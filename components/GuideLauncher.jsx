'use client'

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { GUIDE_MARK } from './guide-mark.mjs'

// The guide's launcher: the Polaris symbol as a small character in a dark circle. Only its four shapes move, on springs.
// It says hello when it arrives, makes a small gesture every 15 to 30 seconds, looks towards the pointer, gives under a press and
// slides out its label on hover or focus (and once by itself on the first scroll of a visit). While the panel is open it
// follows the conversation: it listens while you type, thinks while the answer is on its way, speaks while it streams
// and nods when it is done. A liquid metal shader (@paper-design/shaders, bundled) fills the shapes where WebGL is available;
// the gradient is the fallback.
// Reduced motion keeps it still.

const SEEN_KEY = 'pl-guide-seen'
// 4 Dec: a small "Any questions?" bubble sits next to the launcher from the start, so it reads as a chat. Its x hides it
// for the rest of the visit (sessionStorage), so it comes back on the next visit; the launcher and its hover
// label stay.
const INVITE_OFF_KEY = 'pl-guide-invite-off'
const INVITE_DELAY_MS = 1200
// 4 Dec: the liquid metal starts in its usual direction (70°), then every 30 to 50 seconds turns slowly (a 5 second
// ease, 40° to 90°) towards another one, so it changes over time without pulling the eye from the page.
const FLOW_START_ANGLE = 70
const FLOW_TURN_MIN_MS = 30000
const FLOW_TURN_RANGE_MS = 20000
const FLOW_TURN_MS = 5000
// Once every spring is at rest only the slow breath moves, so the loop drops to about 20 frames a second.
const REST_FRAME_MS = 50
const REST_EPSILON = 0.002

export const GuideLauncher = forwardRef(function GuideLauncher(
  { open, mode, label, onToggle },
  ref
) {
  const buttonRef = useRef(null)
  const wrapRef = useRef(null)
  const engine = useRef(null)
  const [showLabel, setShowLabel] = useState(false)
  const [invite, setInvite] = useState(false)
  const inviteRef = useRef(false)
  useImperativeHandle(ref, () => buttonRef.current)

  useEffect(() => {
    let off = false
    try {
      off = sessionStorage.getItem(INVITE_OFF_KEY) === '1'
    } catch {
      /* storage may be blocked */
    }
    if (off) return undefined
    const t = setTimeout(() => {
      inviteRef.current = true
      setInvite(true)
    }, INVITE_DELAY_MS)
    return () => clearTimeout(t)
  }, [])
  const dismissInvite = () => {
    inviteRef.current = false
    setInvite(false)
    try {
      sessionStorage.setItem(INVITE_OFF_KEY, '1')
    } catch {
      /* storage may be blocked */
    }
    buttonRef.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    const fab = buttonRef.current
    if (!fab) return undefined
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
    const spring = (v, k = 380, c = 18) => ({ v, t: v, s: 0, k, c })
    const kick = (q, s) => {
      q.s += s
    }
    const body = fab.querySelector('.pl-guide-body')
    const dir = { br: [1, 1], bl: [-1, 1], tl: [-1, -1], tr: [1, -1] }
    const parts = ['br', 'bl', 'tl', 'tr'].map((k, i) => ({
      el: fab.querySelector('.' + k),
      d: dir[k],
      o: spring(0, 420 - i * 40, 19 - i),
      r: spring(0, 300 - i * 20, 14)
    }))
    const B = {
      x: spring(0, 260, 16),
      y: spring(0, 520, 20),
      r: spring(0, 220, 13),
      sx: spring(1, 640, 16),
      sy: spring(1, 640, 16)
    }
    const look = { x: spring(0, 160, 14), y: spring(0, 160, 14), r: spring(0, 140, 12) }
    const all = [...Object.values(B), ...Object.values(look), ...parts.flatMap((p) => [p.o, p.r])]
    let busy = false,
      timer = null,
      raf = 0,
      restTimer = 0,
      idleTimer = 0,
      alive = true,
      clipParts = null,
      flowTimer = 0,
      flowRaf = 0,
      hover = false,
      isOpen = false
    let last = performance.now()
    const t0 = last

    const frame = (now) => {
      const dt = Math.min(0.032, (now - last) / 1000)
      last = now
      for (const q of all) {
        q.s += (-q.k * (q.v - q.t) - q.c * q.s) * dt
        q.v += q.s * dt
      }
      const breath = Math.sin(((now - t0) / 1800) * Math.PI) * 0.018
      body.style.translate = `${B.x.v + look.x.v}px ${B.y.v + look.y.v}px`
      body.style.rotate = `${B.r.v + look.r.v}deg`
      body.style.scale = `${B.sx.v + breath * 0.6} ${B.sy.v - breath}`
      for (const p of parts) {
        p.el.style.translate = `${p.d[0] * p.o.v}px ${p.d[1] * p.o.v}px`
        p.el.style.rotate = `${p.r.v}deg`
      }
      if (clipParts)
        parts.forEach((p, i) =>
          clipParts[i].setAttribute(
            'transform',
            `translate(${p.d[0] * p.o.v} ${p.d[1] * p.o.v}) rotate(${p.r.v} 82 82)`
          )
        )
      raf = 0
      if (!alive || document.hidden) return
      const atRest = all.every(
        (q) => Math.abs(q.v - q.t) < REST_EPSILON && Math.abs(q.s) < REST_EPSILON
      )
      if (atRest) {
        restTimer = setTimeout(() => {
          restTimer = 0
          raf = requestAnimationFrame(frame)
        }, REST_FRAME_MS)
      } else raf = requestAnimationFrame(frame)
    }
    // a hidden tab stops the loop; it starts again when the tab comes back
    const onVisibility = () => {
      if (document.hidden || still || raf || restTimer) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const act = async (fn) => {
      if (busy || still) return
      busy = true
      try {
        await fn()
      } finally {
        busy = false
      }
    }
    const acts = {
      hello: async () => {
        B.sx.v = B.sy.v = 0
        B.r.v = -50
        await sleep(380)
        await acts.wave()
      },
      wave: async () => {
        const h = parts[3]
        B.r.t = -6
        h.o.t = 8
        h.r.t = -34
        await sleep(150)
        h.r.t = 10
        await sleep(150)
        h.r.t = -30
        await sleep(150)
        h.r.t = 6
        await sleep(150)
        h.r.t = 0
        h.o.t = 0
        B.r.t = 0
        await sleep(250)
      },
      tilt: async () => {
        const s = Math.random() < 0.5 ? -1 : 1
        B.r.t = 15 * s
        kick(B.sy, -1.2)
        await sleep(900)
        B.r.t = 0
        await sleep(300)
      },
      nod: async () => {
        for (let i = 0; i < 2; i++) {
          B.y.t = 3.2
          await sleep(110)
          B.y.t = 0
          await sleep(150)
        }
      },
      wiggle: async () => {
        for (const r of [9, -8, 6, -4, 0]) {
          B.r.t = r
          await sleep(85)
        }
      }
    }
    const stop = () => {
      clearInterval(timer)
      timer = null
    }
    const setMode = (m) => {
      stop()
      look.r.t = 0
      if (m === 'listen') {
        look.x.t = -2.5
        look.y.t = -2
        look.r.t = -8
      }
      if (m === 'think')
        timer = setInterval(() => {
          B.r.t += 90
          kick(B.sy, -1.4)
        }, 520)
      if (m === 'speak') {
        B.r.t = Math.round(B.r.t / 90) * 90
        timer = setInterval(() => {
          kick(B.sy, 1.6 + Math.random())
          kick(B.sx, -1.2)
        }, 150)
      }
      if (m === 'done') {
        B.r.t = Math.round(B.r.t / 90) * 90
        act(acts.nod)
      }
      if (m === 'open') {
        B.r.t = Math.round(B.r.t / 90) * 90
        look.x.t = look.y.t = 0
      }
    }
    const setOpen = async (v) => {
      if (v === isOpen) return
      isOpen = v
      if (v) {
        B.r.t = 90
        kick(B.sy, -3)
      } else {
        stop()
        B.r.t = Math.round(B.r.t / 90) * 90 - 90
        look.x.t = look.y.t = look.r.t = 0
        await sleep(420)
        act(acts.wave)
      }
    }
    engine.current = {
      setMode,
      setOpen,
      label: (on) => setShowLabel(on),
      get hover() {
        return hover
      }
    }

    const onMove = (e) => {
      if (isOpen) {
        look.x.t = look.y.t = look.r.t = 0
        return
      }
      const r = fab.getBoundingClientRect(),
        dx = e.clientX - (r.x + r.width / 2),
        dy = e.clientY - (r.y + r.height / 2),
        d = Math.hypot(dx, dy) || 1,
        k = d > 420 ? 0 : Math.min(1, (420 - d) / 300)
      look.x.t = (dx / d) * 3 * k
      look.y.t = (dy / d) * 3 * k
      look.r.t = (dx / d) * 5 * k
    }
    const onEnter = () => {
      hover = true
      if (!isOpen) {
        setShowLabel(true)
        kick(B.y, -60)
        kick(B.sy, 2.4)
      }
    }
    const onLeave = () => {
      hover = false
      setShowLabel(false)
    }
    const onLight = (e) => {
      const r = fab.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width,
        y = (e.clientY - r.top) / r.height
      fab.style.setProperty('--mx', (x * 100).toFixed(1) + '%')
      fab.style.setProperty('--my', (y * 100).toFixed(1) + '%')
      fab.style.setProperty(
        '--ma',
        ((Math.atan2(y - 0.5, x - 0.5) * 180) / Math.PI).toFixed(1) + 'deg'
      )
    }
    const onFocus = () => setShowLabel(fab.matches(':focus-visible') && !isOpen)
    const onBlur = () => setShowLabel(false)
    const onDown = () => {
      B.sx.t = 1.14
      B.sy.t = 0.82
    }
    const onUp = () => {
      if (B.sy.t !== 0.82) return
      B.sx.t = 1
      B.sy.t = 1
      kick(B.sy, 4)
      kick(B.sx, -3)
    }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerup', onUp)
    fab.addEventListener('pointerenter', onEnter)
    fab.addEventListener('pointerleave', onLeave)
    fab.addEventListener('pointermove', onLight)
    fab.addEventListener('focus', onFocus)
    fab.addEventListener('blur', onBlur)
    fab.addEventListener('pointerdown', onDown)

    // alone: a small gesture every 15 to 30 seconds; the first visit says hello, and the first scroll shows the label once
    const idle = () => {
      idleTimer = setTimeout(
        () => {
          if (!isOpen && !hover && !document.hidden) {
            const r = Math.random()
            act(r < 0.35 ? acts.tilt : r < 0.6 ? acts.wave : r < 0.8 ? acts.nod : acts.wiggle)
          }
          idle()
        },
        15000 + Math.random() * 15000
      )
    }
    let seen = false
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === '1'
    } catch {
      /* storage may be blocked */
    }
    const helloTimer = setTimeout(() => act(acts.hello), seen ? 400 : 900)
    const onFirstScroll = async () => {
      window.removeEventListener('scroll', onFirstScroll)
      try {
        sessionStorage.setItem(SEEN_KEY, '1')
      } catch {
        /* storage may be blocked */
      }
      if (isOpen || hover) return
      act(acts.wave)
      if (inviteRef.current) return
      setShowLabel(true)
      await sleep(2800)
      if (!hover) setShowLabel(false)
    }
    if (!seen) window.addEventListener('scroll', onFirstScroll, { passive: true })

    if (!still) {
      raf = requestAnimationFrame(frame)
      idle()
      ;(async () => {
        try {
          const P = await import('@paper-design/shaders')
          if (!alive) return
          const NS = 'http://www.w3.org/2000/svg',
            SIZE = 50,
            OFF = (SIZE - 32) / 2,
            SC = 32 / 164
          const defs = document.createElementNS(NS, 'svg')
          defs.setAttribute('width', '0')
          defs.setAttribute('height', '0')
          defs.setAttribute('aria-hidden', 'true')
          defs.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'
          defs.innerHTML = `<clipPath id="plGuideMetalClip" clipPathUnits="userSpaceOnUse" transform="translate(${OFF} ${OFF}) scale(${SC})">${parts.map((p) => `<path d="${p.el.querySelector('path').getAttribute('d')}"/>`).join('')}</clipPath>`
          wrapRef.current?.append(defs)
          clipParts = [...defs.querySelectorAll('path')]
          const host = document.createElement('span')
          host.className = 'pl-guide-metal'
          body.append(host)
          const dot = new Image()
          dot.src =
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='
          await dot.decode()
          let angle = FLOW_START_ANGLE
          const metal = new P.ShaderMount(
            host,
            P.liquidMetalFragmentShader,
            {
              u_colorBack: P.getShaderColorFromString('#00000000'),
              u_colorTint: P.getShaderColorFromString('#FFFFFF'),
              u_image: dot,
              u_contour: 0.4,
              u_distortion: 0.07,
              u_softness: 0.1,
              u_repetition: 2,
              u_shiftRed: 0.3,
              u_shiftBlue: 0.3,
              u_angle: angle,
              u_isImage: false,
              u_shape: 1,
              u_fit: P.ShaderFitOptions.contain,
              u_scale: 1.2,
              u_rotation: 0,
              u_offsetX: 0,
              u_offsetY: 0,
              u_originX: 0.5,
              u_originY: 0.5,
              u_worldWidth: 0,
              u_worldHeight: 0
            },
            undefined,
            1,
            0,
            2,
            undefined,
            ['u_image']
          )
          fab.classList.add('has-metal')
          const turn = () => {
            flowTimer = setTimeout(
              () => {
                if (!alive) return
                const from = angle
                const to = from + (Math.random() < 0.5 ? -1 : 1) * (40 + Math.random() * 50)
                const t0 = performance.now()
                const step = (now) => {
                  if (!alive) return
                  const k = Math.min(1, (now - t0) / FLOW_TURN_MS)
                  angle = from + (to - from) * (k * k * (3 - 2 * k))
                  metal.setUniforms({ u_angle: ((angle % 360) + 360) % 360 })
                  if (k < 1) flowRaf = requestAnimationFrame(step)
                  else turn()
                }
                flowRaf = requestAnimationFrame(step)
              },
              FLOW_TURN_MIN_MS + Math.random() * FLOW_TURN_RANGE_MS
            )
          }
          turn()
        } catch {
          clipParts = null
          body.querySelector('.pl-guide-metal')?.remove()
        }
      })()
    } else {
      fab.querySelectorAll('.pg-anim').forEach((a) => a.remove())
    }

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      clearTimeout(restTimer)
      stop()
      clearTimeout(idleTimer)
      clearTimeout(helloTimer)
      clearTimeout(flowTimer)
      cancelAnimationFrame(flowRaf)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('scroll', onFirstScroll)
      engine.current = null
    }
  }, [])

  useEffect(() => {
    engine.current?.setOpen(open)
    if (open) setShowLabel(false)
  }, [open])
  useEffect(() => {
    if (open) engine.current?.setMode(mode)
  }, [open, mode])

  return (
    <div
      ref={wrapRef}
      className={
        'pl-guide-launcher' +
        (showLabel && !open && !invite ? ' show-label' : '') +
        (invite && !open ? ' has-invite' : '') +
        (open ? ' is-open' : '')
      }
    >
      {invite && !open ? (
        <div className="pl-guide-invite">
          <button type="button" className="pl-guide-invite-text" tabIndex={-1} onClick={onToggle}>
            {label}
          </button>
          <button
            type="button"
            className="pl-guide-invite-close"
            aria-label="Hide this message"
            onClick={dismissInvite}
          >
            <svg width="8" height="8" viewBox="0 0 10 10" aria-hidden="true">
              <path
                d="M1.5 1.5l7 7M8.5 1.5l-7 7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      ) : null}
      <span className="pl-guide-label" aria-hidden="true">
        {label}
      </span>
      <button
        ref={buttonRef}
        type="button"
        className="pl-guide-fab"
        aria-label={open ? 'Close the guide' : label}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span className="pl-guide-body">
          <svg
            className="pl-guide-face"
            viewBox="0 0 164 164"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: GUIDE_MARK }}
          />
        </span>
      </button>
    </div>
  )
})
