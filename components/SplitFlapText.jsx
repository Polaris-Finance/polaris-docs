'use client'

import { useEffect, useRef, useState } from 'react'

// Rotates a short line of text between languages like an airport split-flap
// board: each tile flips through a few random characters of the same script
// before landing on its letter. The first phrase is the resting one, shown
// whenever `active` is false and to screen readers at all times.

const WIDE = /[぀-ヿ㐀-鿿가-힯]/
const POOLS = [
  [/[가-힯]/, '가나다라마바사아자차카타파하원언로질문'],
  [/[぀-ヿ㐀-鿿]/, '用你的语言提问あなたの言語で質問日月山川'],
  [/[Ѐ-ӿ]/, 'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯ'],
  [/./, 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz']
]
const FLIPS = 3
const FLIP_MS = 70
const STAGGER_MS = 28

function randomLike(char) {
  const pool = POOLS.find(([re]) => re.test(char))[1]
  return pool[Math.floor(Math.random() * pool.length)]
}

function Tile({ char, delay }) {
  const [shown, setShown] = useState(char)
  const [flip, setFlip] = useState(0)
  const last = useRef(char)

  useEffect(() => {
    // Effects can run twice in development; only animate a real change.
    if (last.current === char) return undefined
    last.current = char
    const timers = []
    const steps =
      char === ' ' ? [' '] : [...Array.from({ length: FLIPS }, () => randomLike(char)), char]
    steps.forEach((step, i) => {
      timers.push(
        window.setTimeout(
          () => {
            setShown(step)
            setFlip((n) => n + 1)
          },
          delay + i * FLIP_MS
        )
      )
    })
    return () => {
      timers.forEach(window.clearTimeout)
      last.current = null
    }
  }, [char, delay])

  // The tile takes the width of the character it shows, so it resizes as it flips.
  const kind = shown === ' ' ? 'space' : WIDE.test(shown) ? 'wide' : 'narrow'
  return (
    <span className={`pl-flap-tile pl-flap-${kind}`}>
      <span key={flip} className="pl-flap-char">
        {shown === ' ' ? '\u00a0' : shown}
      </span>
    </span>
  )
}

export function SplitFlapText({ phrases, active, intervalMs = 3000 }) {
  const [index, setIndex] = useState(0)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!active || reduced) return undefined
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % phrases.length), intervalMs)
    return () => {
      window.clearInterval(timer)
      setIndex(0)
    }
  }, [active, reduced, phrases.length, intervalMs])

  const length = Math.max(...phrases.map((p) => Array.from(p).length))
  const current = active && !reduced ? phrases[index % phrases.length] : phrases[0]
  const chars = Array.from(current.normalize('NFC'))
  while (chars.length < length) chars.push(' ')

  return (
    <>
      <span className="pl-sr-only">{phrases[0]}</span>
      <span className="pl-flap" aria-hidden="true">
        {chars.map((char, i) => (
          <Tile key={i} char={char} delay={i * STAGGER_MS} />
        ))}
      </span>
    </>
  )
}
