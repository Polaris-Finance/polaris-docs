// Polaris Academy diagrams. Each figure (found by its aria-label) is redrawn as SVG in the Polaris style: the Academy
// background a little darker, Aeonik, token marks centred on their lines, right angles, bars as columns of light.
// Words, numbers and order come from the existing figures. Load after the page: <script src="themes/diagrams-c.js"></script>
(() => {

const IC = { fp: 'assets/dedb3b931e1e66e9966277b5b932edc1.png', vp: 'assets/659881247dfa8a3bcbb1a5e5d8077ac3.png', p: 'assets/999de04bd8da1eb19fd98b918e37a246.png', u: 'assets/62891da0c896d8e475d3edc1a5c4da70.png', gd: 'assets/ce349c909018a2a269810d86547fd948.png', eth: 'assets/19e3b8284a4146f18d3de8fb94a5e805.svg' };
const INK = { eth: '#C9D1E0', gd: '#CFB27A', fp: '#4FC4AE', vp: '#F2834A', p: '#7C93FF', u: '#D9DADC', g: '#4FC4AE', r: '#AFC3DE', n: '#8097AA', cost: '#E5675A' };
const HI = { eth: '#EEF1F7', gd: '#EBD9B0', fp: '#A6E6DA', vp: '#F9C2A3', p: '#C3CEFF', u: '#FFFFFF', g: '#A6E6DA', r: '#E1E7F2', n: '#B7C5D2', cost: '#F4B1A8' };
const FLAT = { gd: '#A88A4E', fp: '#2E9C88', vp: '#DE6F33', p: '#5B72E6', u: '#B4B8BF', g: '#3E9F86', r: '#D2584B', n: '#A3A7AE', cost: '#D2584B' };
const T = {
  A: { bg: '#090B0D', rim: 'rgba(249,252,254,.10)', tx: '#F9FCFE', sub: '#8097AA', line: 'rgba(128,151,170,.55)', grid: 'rgba(128,151,170,.16)', node: '#0D1013', nodeRim: 'rgba(128,151,170,.42)' },
  B: { bg: '#F7F6F2', rim: 'rgba(41,41,41,.08)', tx: '#292929', sub: '#6B6F76', line: '#8C9097', grid: 'rgba(41,41,41,.10)', node: '#FFFFFF', nodeRim: 'rgba(41,41,41,.14)' },
  C: { bg: '#00061A', rim: 'rgba(200,218,255,.12)', tx: '#F9FCFE', sub: '#8097AA', line: 'rgba(200,218,255,.38)', grid: 'rgba(200,218,255,.10)', node: 'rgba(20,24,34,.78)', nodeRim: 'rgba(200,218,255,.22)' },
};
let uid = 0, BGV = 0, FS = 1;
const esc = s => s.replace(/&/g, '&amp;');
const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" fill="${o.c}" font-size="${(o.s || 13) * FS}" font-weight="${o.w || 400}" text-anchor="${o.a || 'start'}" ${o.ls ? `letter-spacing="${o.ls}"` : ''} dominant-baseline="middle">${esc(s)}</text>`;
const iconC = (cx, cy, k, s = 16) => { const z = s * 1.2 * FS; return `<image href="${IC[k]}" x="${cx - z / 2}" y="${cy - z / 2}" width="${z}" height="${z}"/>`; };
const icon = (x, y, k, s = 16) => { const z = s * 1.2 * FS; return `<image href="${IC[k]}" x="${x - (z - s * FS)}" y="${y - z / 2}" width="${z}" height="${z}"/>`; };
const chamf = (x, y, w, h, c) => `M${x + c} ${y}H${x + w}V${y + h - c}L${x + w - c} ${y + h}H${x}V${y + c}Z`;
const arrow = (pts, col, id) => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="1.2" marker-end="url(#ah${id})"/>`;

function frame(th, w, h, body, aura) {
  const t = T[th], id = ++uid;
  let bg = `<rect width="${w}" height="${h}" fill="${t.bg}"/>`;
  if (th === 'C') {
    const v = BGV, tk = INK[aura[2]] || INK.p;
    bg = `<rect width="${w}" height="${h}" fill="#0E1118"/><image href="assets/93da62a0485f462fc37c94ecf510b08f.jpg" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/><rect width="${w}" height="${h}" fill="#04060C" opacity=".32"/>`;
    const light = (cx, cy, sx, sy, col, op, n) => `<radialGradient id="${n}${id}" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(${cx} ${cy}) scale(${sx} ${sy})"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient><rect width="${w}" height="${h}" fill="url(#${n}${id})"/>`;
    const grain = op => `<filter id="gn${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 ${op} 0"/></filter><rect width="${w}" height="${h}" filter="url(#gn${id})"/>`;
    const vign = op => `<radialGradient id="vg${id}" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#03050A" stop-opacity="0"/><stop offset="1" stop-color="#03050A" stop-opacity="${op}"/></radialGradient><rect width="${w}" height="${h}" fill="url(#vg${id})"/>`;
    const rim = `<linearGradient id="rm${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9D6FF" stop-opacity=".4"/><stop offset=".35" stop-color="#C9D6FF" stop-opacity="0"/></linearGradient><rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="18" fill="none" stroke="url(#rm${id})"/>`;
    if (v === 0) bg += light(0, 0, w * .75, h * .98, '#FFFFFF', .09, 'sh');
    if (v === 1) bg += light(0, 0, w * .75, h * .98, '#FFFFFF', .12, 'sh') + vign(.8) + grain(.11) + rim;
    if (v === 2) bg += light(w * .1, -h * .1, w * .8, h * 1.1, tk, .38, 'sh') + light(w, h, w * .5, h * .7, tk, .12, 'sb') + grain(.06) + rim;
    if (v === 3) bg += light(0, 0, w * .7, h * .9, '#FFFFFF', .08, 'sh') + light(w * .5, h * 1.3, w * .8, h * .75, '#7C93FF', .42, 'hz') + light(w * .5, h * 1.04, w * .5, h * .16, '#B7C4FF', .3, 'hc') + grain(.06) + rim;
    if (v === 4) bg += light(0, 0, w * .75, h, '#DCE4FF', .18, 'sh') + light(w, h, w * .65, h * .85, '#4FC4AE', .18, 'sb') + vign(.5) + grain(.05) + rim;
  }
  if (th === 'A') {
    const m = 10, k = 14; bg += `<path d="M${k} ${m}h10M${m} ${k}v10M${w - k} ${h - m}h-10M${w - m} ${h - k}v-10" stroke="${t.sub}" stroke-width="1" opacity=".7"/>`;
  }
  return `<svg viewBox="0 0 ${w} ${h}" role="img" font-family="Aeonik, system-ui, sans-serif"><defs><marker id="ah${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8" fill="none" stroke="context-stroke" stroke-width="1.3"/></marker>
  <filter id="gl${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><feGaussianBlur stdDeviation="3"/></filter></defs>${bg}${body(t, id)}<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="${th === 'A' ? 0 : 18}" fill="none" stroke="${t.rim}"/></svg>`;
}

function bar(th, x, y, w, h, k, id, label, end) {
  const t = T[th]; let s = '';
  if (th === 'A') {
    const c = Math.min(8, h / 3);
    s += `<path d="${chamf(x, y, w, h, c)}" fill="${INK[k]}" fill-opacity=".13" stroke="${INK[k]}" stroke-opacity=".75" stroke-width="1"/>`;
    s += `<path d="M${x + c} ${y + 1}H${x + w - 1}" stroke="${INK[k]}" stroke-width="2.5"/>`;
  } else if (th === 'B') {
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${FLAT[k]}"/>`;
  } else {
    const g = `cg${id}${k}${Math.round(x)}${Math.round(y)}`;
    s += `<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${INK[k]}" stop-opacity=".62"/><stop offset="1" stop-color="${INK[k]}" stop-opacity=".05"/></linearGradient>`;
    s += `<g class="rise">`; s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="url(#${g})"/>`;
    const e = .8, r = 3; let d = `M${x + (end === 'l' ? e : 2)} ${end === 'l' ? y + h - 2 : y + e}`;
    if (end === 'l') d += `V${y + r}Q${x + e} ${y + e} ${x + r} ${y + e}H${x + w - 2}`;
    else if (end === 'r') d += `H${x + w - r}Q${x + w - e} ${y + e} ${x + w - e} ${y + r}V${y + h - 2}`;
    else d += `H${x + w - 2}`;
    s += `<path d="${d}" fill="none" stroke="${HI[k]}" stroke-width="1" stroke-opacity=".4" stroke-linejoin="round" stroke-linecap="round"/></g>`;   // no glow on the edge, only a fine line
  }
  if (label) {
    const col = th === 'B' ? (k === 'u' ? '#292929' : '#FFFFFF') : th === 'A' ? HI[k] : '#F9FCFE';
    const cy = th === 'C' && h > 30 ? y + Math.min(h / 2, 22) : y + h / 2;
    const sm = h < 20, fs = sm ? 11 : 13, is = sm ? 11 : 15, tw = label.length * fs * .55 + is + 6; s += icon(x + w / 2 - tw / 2, cy, k, is) + txt(x + w / 2 - tw / 2 + is + 6, cy + 1, label, { c: col, s: fs, w: 500 });
  }
  return s;
}

function fig1(th) {
  const C = th === 'C', W = 760, H = 320, B = 258, U = 104, cols = [['1.50 ETH', 1.2, .3, 'Today'], ['1.80 ETH', 1.3, .5, 'Polaris grows'], ['1.35 ETH', 1.2, .15, 'ETH leaves the curve'], ['1.20 ETH', 1.2, 0, 'Worst case']];
  return frame(th, W, H, (t, id) => {
    let s = `<path d="M28 ${B}H${W - 28}" stroke="${t.line}" stroke-width="1"/>`;
    if (th === 'A') for (let i = 0; i <= 18; i++) s += `<path d="M${28 + i * (W - 56) / 18} ${B}v${i % 6 ? 3 : 6}" stroke="${t.sub}" stroke-width="1"/>`;
    let bars = '', labs = '';
    cols.forEach(([tot, f, v, lab], i) => {
      const cx = 105 + i * 183, w = 116, x = cx - w / 2, hf = f * U, hv = v * U, gap = th === 'B' ? 3 : 4;
      bars += bar(th, x, B - hf, w, hf, 'fp', id, f.toFixed(2));
      if (v) bars += bar(th, x, B - hf - gap - hv, w, hv, 'vp', id, v.toFixed(2));
      const top = B - hf - (v ? gap + hv : 0);
      labs += txt(cx, top - (C ? 20 : 16), tot, { c: t.tx, s: C ? 17 : 15, w: 500, a: 'middle' }) + txt(cx, B + (C ? 28 : 22), lab, { c: C ? '#B7C5D2' : t.sub, s: 13, a: 'middle' });
    });
    if (C) {
      cols.forEach((c, i) => { const cx = 105 + i * 183; s += `<ellipse cx="${cx}" cy="${B + 2}" rx="70" ry="9" fill="${INK.fp}" opacity=".32" filter="url(#gl${id})"/><path d="M${cx - 58} ${B}H${cx + 58}" stroke="${HI.fp}" stroke-opacity=".55" stroke-width="1"/>`; });
    }
    return s + bars + labs;
  }, [.15, 1, 'fp']);
}

function fig6(th) {
  const W = 760, H = 280, X0 = 330, K = .78, rows = [['Minter yield, 0.1 pETH', 0, 300, 'g', '+$300'], ['Health Rate', 300, 360, 'g', '+$60'], ['Peg-buy and redemption fees', 360, 450, 'g', '+$90'], ['Base Rate', 50, 450, 'cost', '−$400']];   // what the minter pays reads red
  return frame(th, W, H, (t, id) => {
    let s = `<path d="M${X0} 22V${H - 26}" stroke="${t.grid}" stroke-dasharray="${th === 'A' ? '2 4' : '0'}"/>`;
    const row = (lab, a, b, k, val, y, strong) => {
      const x = X0 + a * K, w = Math.max((b - a) * K, 6), h = 22;
      let r = txt(28, y, lab, { c: strong ? t.tx : t.sub, s: 14, w: strong ? 500 : 400 });
      r += bar(th, x, y - h / 2, w, h, k, id, null, th === 'C' ? (k === 'r' || k === 'cost' ? 'l' : 'r') : null);
      const vc = th === 'B' ? FLAT[k === 'n' ? 'n' : k] : INK[k];
      r += txt(x + w + 12, y + 1, val, { c: k === 'n' ? t.tx : vc, s: 14, w: 500 });
      return r;
    };
    rows.forEach((r, i) => { s += row(r[0], r[1], r[2], r[3], r[4], 40 + i * 46); });
    if (th === 'C') {
      const ends = [[300, 0], [360, 1], [450, 2], [50, 3]], st = (xv, y1, y2) => `<path d="M${X0 + xv * K} ${y1}V${y2}" stroke="#B7C5D2" stroke-opacity=".35" stroke-dasharray="2 3"/>`;
      s += st(300, 40 + 11, 86 - 11) + st(360, 86 + 11, 132 - 11) + st(450, 132 + 11, 178 - 11) + st(50, 178 + 11, 246 - 11);
    }
    s += `<path d="M28 ${218}H${W - 28}" stroke="${t.line}" stroke-opacity=".6"/>`;
    s += row('Net of these flows', 0, 50, th === 'B' ? 'n' : 'u', '+$50', 246, true);
    return s;
  }, [.5, .2, 'g']);
}

function fig5(th) {
  const W = 1200, H = 380;
  return frame(th, W, H, (t, id) => {
    const node = (x, y, w, h, title, sub, o = {}) => {
      let r = '';
      if (th === 'A') { r += `<path d="${chamf(x, y, w, h, 10)}" fill="${t.node}" stroke="${o.key ? '#F9FCFE' : t.nodeRim}" stroke-opacity="${o.key ? .8 : 1}"/>`; if (o.key) r += `<path d="M${x + 10} ${y + 1}H${x + 52}" stroke="${INK.p}" stroke-width="2.5"/>`; }
      else if (th === 'B') r += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${t.node}" stroke="${o.key ? '#292929' : t.nodeRim}"/>`;
      else r += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2 > 30 ? 16 : h / 2}" fill="${t.node}" stroke="${o.key ? 'rgba(195,206,255,.6)' : t.nodeRim}"/>` + (o.key ? `` : '');
      const cx = x + w / 2;
      if (sub) { r += txt(cx, y + h / 2 - 10, title, { c: t.tx, s: 16, w: 500, a: 'middle' }); r += typeof sub === 'string' ? txt(cx, y + h / 2 + 13, sub, { c: t.sub, s: 13, a: 'middle' }) : sub(cx, y + h / 2 + 14); }
      else r += txt(cx, y + h / 2 + 1, title, { c: t.tx, s: 16, w: 500, a: 'middle' });
      return r;
    };
    const L = t.line, G = th === 'B' ? FLAT.g : INK.g, R = th === 'B' ? FLAT.r : INK.r;
    let s = '';
    s += node(30, 158, 140, 60, 'Alice');
    s += node(330, 138, 380, 100, "Alice’s position", (cx, y) => {
      const a = '10 pETH collateral', b = 'and', c = '10,000 USDp debt', x0 = cx - 149;
      return icon(x0, y, 'p', 15) + txt(x0 + 20, y + 1, a, { c: t.sub, s: 13 }) + txt(x0 + 130, y + 1, b, { c: t.sub, s: 13 }) + icon(x0 + 158, y, 'u', 15) + txt(x0 + 178, y + 1, c, { c: t.sub, s: 13 });
    }, { key: 1 });
    s += arrow([[170, 176], [326, 176]], L, id) + txt(248, 162, '10 pETH', { c: t.sub, s: 13, a: 'middle' });
    s += arrow([[330, 202], [174, 202]], L, id) + txt(252, 222, '10,000 USDp', { c: t.sub, s: 13, a: 'middle' });
    const RX = 900, RW = 250;
    s += node(RX, 30, RW, 64, 'Fee Router', 'pETH flows');
    s += node(RX, 156, RW, 64, 'Arbitrageurs', 'Peg fees');
    s += node(RX, 282, RW, 64, 'Riskier positions', 'Health Rate');
    const BX = 820;
    s += `<path d="M${RX} 62H${BX}M${RX} 314H${BX}M${BX} 62V314" fill="none" stroke="${G}" stroke-width="1.2"/>`;
    s += arrow([[RX, 188], [714, 188]], G, id);
    s += txt(770, 174, 'EARNS', { c: G, s: 11, w: 500, a: 'middle', ls: '.14em' });
    s += node(380, 300, 280, 56, 'Earn Pool and sPOLAR');
    s += arrow([[520, 238], [520, 296]], R, id) + txt(530, 266, 'PAYS INTEREST', { c: R, s: 11, w: 500, ls: '.14em' });
    return s;
  }, [.45, .45, 'p']);
}





const pbox = (th, t, X, Y, BW, BH, k) => th === 'A' ? `<path d="${chamf(X, Y, BW, BH, 9)}" fill="${t.node}" stroke="#F9FCFE" stroke-opacity=".8"/><path d="M${X + 9} ${Y + 1}H${X + 44}" stroke="${INK[k]}" stroke-width="2.5"/>`
  : th === 'B' ? `<rect x="${X}" y="${Y}" width="${BW}" height="${BH}" rx="10" fill="#FFFFFF" stroke="#292929"/>`
  : `<rect x="${X}" y="${Y}" width="${BW}" height="${BH}" rx="14" fill="${t.node}" stroke="${k === 'gd' ? 'rgba(207,178,122,.55)' : k === 'u' ? 'rgba(217,218,220,.5)' : 'rgba(195,206,255,.55)'}"/>`;
const runs = (th, id, list) => th !== 'C' ? '' : list.map(([d, c], i) => { const an = `<animate attributeName="stroke-dashoffset" from="14" to="-100" dur="2.8s" begin="${i * .45}s" repeatCount="indefinite"/>`;
  return `<g class="run"><path d="${d}" pathLength="100" fill="none" stroke="${c}" stroke-width="4" stroke-dasharray="14 200" opacity=".3" filter="url(#gl${id})">${an}</path><path d="${d}" pathLength="100" fill="none" stroke="${c}" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="14 200">${an}</path></g>`; }).join('');
const cols = th => ({ G: th === 'B' ? FLAT.g : INK.g, R: th === 'B' ? FLAT.r : INK.r, Au: th === 'B' ? FLAT.gd : INK.gd });

function fig5s(th) {
  const W = 760, H = 290;
  return frame(th, W, H, (t, id) => {
    const L = t.line, { G, R } = cols(th), X = 212, Y = 86, BW = 300, BH = 88, cx = X + BW / 2, cy = Y + BH / 2;
    let s = pbox(th, t, X, Y, BW, BH, 'p') + txt(cx, cy - 12, 'Alice’s position', { c: t.tx, s: 16, w: 500, a: 'middle' });
    const x0 = cx - 124, y = cy + 13;
    s += icon(x0, y, 'p', 13) + txt(x0 + 18, y + 1, '10 pETH collateral', { c: t.sub, s: 12 }) + txt(x0 + 116, y + 1, 'and', { c: t.sub, s: 12 }) + icon(x0 + 143, y, 'u', 13) + txt(x0 + 161, y + 1, '10,000 USDp debt', { c: t.sub, s: 12 });
    s += txt(24, cy + 1, 'Alice', { c: t.tx, s: 16, w: 500 });
    s += arrow([[80, cy - 11], [X - 5, cy - 11]], L, id) + txt((80 + X) / 2, cy - 24, '10 pETH', { c: t.sub, s: 13, a: 'middle' });
    s += arrow([[X, cy + 11], [85, cy + 11]], L, id) + txt((80 + X) / 2, cy + 28, '10,000 USDp', { c: t.sub, s: 13, a: 'middle' });
    const RX = 584, BX = 564, ys = [cy - 84, cy, cy + 84];
    [['Fee Router', 'pETH flows'], ['Arbitrageurs', 'Peg fees'], ['Riskier positions', 'Health Rate']].forEach(([a, b], i) => {
      s += txt(RX, ys[i] - 9, a, { c: t.tx, s: 15, w: 500 }) + txt(RX, ys[i] + 11, b, { c: t.sub, s: 12 }) + `<path d="M${RX - 10} ${ys[i]}H${BX}" stroke="${G}" stroke-width="1.2"/>`; });
    s += `<path d="M${BX} ${ys[0]}V${ys[2]}" stroke="${G}" stroke-width="1.2"/>` + arrow([[BX, cy], [X + BW + 4, cy]], G, id) + txt((BX + X + BW) / 2, cy - 12, 'EARNS', { c: G, s: 10, w: 500, a: 'middle', ls: '.14em' });
    s += arrow([[cx, Y + BH], [cx, 236]], R, id) + txt(cx + 10, Y + BH + 30, 'PAYS INTEREST', { c: R, s: 10, w: 500, ls: '.14em' }) + txt(cx, 258, 'Earn Pool and sPOLAR', { c: t.tx, s: 15, w: 500, a: 'middle' });
    return s + runs(th, id, [[`M80 ${cy - 11}H${X - 5}`, HI.p], [`M${X} ${cy + 11}H85`, HI.u], ...ys.map(yy => [`M${RX - 10} ${yy}H${BX}V${cy}H${X + BW + 4}`, HI.g]), [`M${cx} ${Y + BH}V236`, HI.r]]);
  }, [.45, .45, 'p']);
}

function fig8s(th) {
  const W = 760, H = 296;
  return frame(th, W, H, (t, id) => {
    const { G, R } = cols(th), by = 126, BW = 250, BH = 76;
    let s = `<path d="M380 28V${H - 28}" stroke="${t.grid}"/>`;
    const box = (cx, sub) => pbox(th, t, cx - BW / 2, by, BW, BH, 'u') + txt(cx, by + 30, 'Bob’s position', { c: t.tx, s: 16, w: 500, a: 'middle' }) + txt(cx, by + 52, sub, { c: t.sub, s: 13, a: 'middle' });
    const item = (cx, y, sign, k, word, col) => { const tw = 11 + (k ? 20 : 0) + word.length * 7; const x0 = cx - tw / 2;
      return txt(x0, y, sign, { c: col, s: 14, w: 500 }) + (k ? icon(x0 + 13, y, k, 14) : '') + txt(x0 + 11 + (k ? 20 : 0), y + 1, word, { c: t.sub, s: 14 }); };
    const head = (cx, words) => { const tw = 22 + words.length * 8.2, x0 = cx - tw / 2; return icon(x0, 34, 'u', 15) + txt(x0 + 22, 35, words, { c: t.tx, s: 16, w: 500 }); };
    const a = 190, b = 570;
    s += head(a, 'USDp above $1') + item(a - 100, 76, '+', 'p', 'pETH', G) + item(a, 76, '+', 'u', 'debt', G) + item(a + 100, 76, '+', null, 'fee', G);
    s += `<path d="M${a - 100} 90V102H${a + 100}V90M${a} 90V102" fill="none" stroke="${G}" stroke-width="1.2"/>` + arrow([[a, 102], [a, by - 4]], G, id) + box(a, 'collateral and debt grow');
    s += head(b, 'USDp below $1') + item(b, 76, '+', null, 'fee', G) + arrow([[b, 90], [b, by - 4]], G, id) + box(b, 'collateral and debt shrink');
    s += `<path d="M${b} ${by + BH}V${by + BH + 18}M${b - 70} ${by + BH + 18}H${b + 70}" fill="none" stroke="${R}" stroke-width="1.2"/>` + arrow([[b - 70, by + BH + 18], [b - 70, by + BH + 42]], R, id) + arrow([[b + 70, by + BH + 18], [b + 70, by + BH + 42]], R, id);
    s += item(b - 70, by + BH + 60, '−', 'p', 'pETH', R) + item(b + 70, by + BH + 60, '−', 'u', 'debt', R);
    return s + runs(th, id, [[`M${a - 100} 90V102H${a}V${by - 4}`, HI.g], [`M${a + 100} 90V102H${a}V${by - 4}`, HI.g], [`M${b} 90V${by - 4}`, HI.g], [`M${b} ${by + BH}V${by + BH + 18}H${b - 70}V${by + BH + 42}`, HI.r], [`M${b} ${by + BH}V${by + BH + 18}H${b + 70}V${by + BH + 42}`, HI.r]]);
  }, [.25, .3, 'u']);
}

function fig9s(th) {
  const W = 760, H = 300;
  return frame(th, W, H, (t, id) => {
    const L = t.line, { G, R, Au } = cols(th), X = 226, Y = 110, BW = 224, BH = 80, cx = X + BW / 2, cy = Y + BH / 2;
    let s = pbox(th, t, X, Y, BW, BH, 'gd') + iconC(cx - 64, cy - 11, 'gd', 16) + txt(cx - 50, cy - 10, 'GOLDp position', { c: t.tx, s: 16, w: 500 }) + txt(cx, cy + 14, '300%, $10,000 GOLDp debt', { c: t.sub, s: 13, a: 'middle' });
    s += iconC(34, cy, 'p', 16) + txt(50, cy + 1, '10 pETH', { c: t.tx, s: 16, w: 500 }) + arrow([[120, cy], [X - 5, cy]], L, id);
    s += iconC(cx, 30, 'p', 16) + txt(cx + 18, 31, 'pETH flows', { c: t.sub, s: 13 }) + arrow([[cx, 45], [cx, Y - 5]], G, id);
    s += arrow([[cx, Y + BH], [cx, 272]], th === 'B' ? FLAT.cost : INK.cost, id) + txt(cx + 10, 236, 'Base Rate', { c: th === 'B' ? FLAT.cost : INK.cost, s: 13 });
    const TX = 480, FX = 516, DX = 532, y1 = 64, y2 = 236;
    s += `<path d="M${X + BW} ${cy}H${TX - 14}M${TX + 14} ${cy}H${FX}M${FX} ${y1}V${y2}" fill="none" stroke="${Au}" stroke-width="1.2"/>` + iconC(TX, cy, 'gd', 16) + txt(TX, cy - 22, 'GOLDp', { c: t.sub, s: 13, a: 'middle' });
    s += arrow([[FX, y1], [DX - 4, y1]], Au, id) + arrow([[FX, y2], [DX - 4, y2]], Au, id) + txt(FX + 8, cy + 1, 'or', { c: t.sub, s: 12 });
    s += txt(DX + 4, y1 - 9, 'GOLDp Earn Pool', { c: t.tx, s: 15, w: 500 }) + txt(DX + 4, y1 + 11, 'Minter interest, liquidation pETH', { c: t.sub, s: 12 });
    s += txt(DX + 4, y2 - 9, 'GOLDp / XAUT or PAXG', { c: t.tx, s: 15, w: 500 }) + txt(DX + 4, y2 + 11, 'Swap fees and incentives', { c: t.sub, s: 12 });
    return s + runs(th, id, [[`M120 ${cy}H${X - 5}`, HI.p], [`M${cx} 45V${Y - 5}`, HI.g], [`M${cx} ${Y + BH}V272`, HI.r], [`M${TX + 14} ${cy}H${FX}V${y1}H${DX - 4}`, HI.gd], [`M${TX + 14} ${cy}H${FX}V${y2}H${DX - 4}`, HI.gd]]);
  }, [.3, .3, 'gd']);
}

function fig10s(th) {
  const W = 760, H = 280;
  return frame(th, W, H, (t, id) => {
    const L = t.line, { Au } = cols(th), X = 276, Y = 100, BW = 200, BH = 80, cx = X + BW / 2, cy = Y + BH / 2;
    let s = pbox(th, t, X, Y, BW, BH, 'gd') + iconC(cx - 32, cy - 11, 'gd', 16) + txt(cx - 18, cy - 10, 'GOLDp', { c: t.tx, s: 16, w: 500 }) + txt(cx, cy + 14, 'gold exposure', { c: t.sub, s: 13, a: 'middle' });
    s += txt(40, cy - 9, 'Bob', { c: t.tx, s: 16, w: 500 }) + txt(40, cy + 12, 'buys GOLDp', { c: t.sub, s: 13 });
    s += arrow([[134, cy], [X - 5, cy]], L, id) + txt((134 + X) / 2, cy - 13, 'SWAP', { c: t.sub, s: 10, w: 500, a: 'middle', ls: '.14em' });
    const FX = 540, DX = 566, ys = [48, cy, 232];
    s += `<path d="M${X + BW} ${cy}H${FX}M${FX} ${ys[0]}V${ys[2]}" fill="none" stroke="${Au}" stroke-width="1.2"/>`;
    ys.forEach((y, i) => { s += arrow([[FX, y], [DX - 4, y]], Au, id) + txt(DX + 4, y + 1, ['Wallet', 'GOLDp Earn Pool', 'GOLDp / ETH pool'][i], { c: t.tx, s: 15, w: 500 }); });
    return s + runs(th, id, [[`M134 ${cy}H${X - 5}`, HI.p], ...ys.map(y => [`M${X + BW} ${cy}H${FX}V${y}H${DX - 4}`, HI.gd])]);
  }, [.3, .3, 'gd']);
}

function fig12s(th) {
  const W = 760, H = 318;
  return frame(th, W, H, (t, id) => {
    const L = t.line; let s = '', rl = [];
    const xs = [46, 194, 366, 530, 680], BW = 116, BH = 52;
    const head = (y, words) => icon(28, y, 'u', 15) + txt(50, y + 1, words, { c: t.tx, s: 16, w: 500 });
    const chain = (y, steps) => {
      xs.forEach((x, i) => { if (!i) return; const a = xs[i - 1] + (steps[i - 1].k ? 16 : BW / 2), b = x - (steps[i].k ? 16 : BW / 2 + 4);
        s += arrow([[a, y], [b, y]], L, id); rl.push([`M${a} ${y}H${b}`, HI.p]); });
      steps.forEach((st, i) => { const x = xs[i];
        if (st.k) s += iconC(x, y, st.k, 18) + txt(x, y - 24, st.a, { c: t.tx, s: 15, w: 500, a: 'middle' }) + (st.b ? txt(x, y + 25, st.b, { c: t.sub, s: 12, a: 'middle' }) : '');
        else s += pbox(th, t, x - BW / 2, y - BH / 2, BW, BH, 'p') + txt(x, y - 8, st.a, { c: t.tx, s: 14, w: 500, a: 'middle' }) + txt(x, y + 12, st.b, { c: t.sub, s: 12, a: 'middle' });
      });
    };
    s += head(34, 'USDp at $1.02, buy at peg');
    chain(106, [{ k: 'eth', a: 'ETH' }, { a: 'Bonding curve', b: 'mint pETH' }, { k: 'p', a: 'pETH' }, { a: 'Peg buy', b: 'USDp at $1' }, { a: 'Sell', b: 'at $1.02' }]);
    s += `<path d="M28 166H${W - 28}" stroke="${t.grid}"/>`;
    s += head(204, 'USDp at $0.98, redeem');
    chain(274, [{ k: 'u', a: 'Buy USDp', b: 'at $0.98' }, { a: 'Redeem', b: 'at $1' }, { k: 'p', a: 'pETH' }, { a: 'Bonding curve', b: 'swap back' }, { k: 'eth', a: 'ETH' }]);
    return s + runs(th, id, rl);
  }, [.3, .3, 'p']);
}

function fig13s(th) {
  const W = 760, H = 280;
  return frame(th, W, H, (t, id) => {
    const { G, R } = cols(th), X = 276, Y = 100, BW = 200, BH = 80, cx = X + BW / 2, cy = Y + BH / 2;
    let s = pbox(th, t, X, Y, BW, BH, 'p') + txt(cx, cy - 10, 'Market flows', { c: t.tx, s: 16, w: 500, a: 'middle' }) + txt(cx, cy + 14, 'set by each market', { c: t.sub, s: 13, a: 'middle' });
    s += iconC(40, cy, 'u', 16) + iconC(58, cy, 'gd', 16) + txt(76, cy + 1, 'Minters', { c: t.tx, s: 16, w: 500 });
    s += arrow([[144, cy], [X - 5, cy]], R, id) + txt((144 + X) / 2, cy - 13, 'INTEREST', { c: R, s: 10, w: 500, a: 'middle', ls: '.14em' });
    const FX = 540, DX = 566, ys = [48, cy, 232];
    s += `<path d="M${X + BW} ${cy}H${FX}M${FX} ${ys[0]}V${ys[2]}" fill="none" stroke="${G}" stroke-width="1.2"/>`;
    ys.forEach((y, i) => { s += arrow([[FX, y], [DX - 4, y]], G, id) + txt(DX + 4, y + 1, ['Earn Pool', 'sPOLAR', 'Future integrations'][i], { c: t.tx, s: 15, w: 500 }); });
    return s + runs(th, id, [[`M144 ${cy}H${X - 5}`, HI.r], ...ys.map(y => [`M${X + BW} ${cy}H${FX}V${y}H${DX - 4}`, HI.g])]);
  }, [.3, .3, 'p']);
}

function colChart(th, cols, o) {
  const W = 760, H = o.H || 320, B = o.B || H - 62, U = o.U, n = cols.length, w = o.w || Math.min(130, (W - 56) / n * .62);
  return frame(th, W, H, (t, id) => {
    let s = `<path d="M28 ${B}H${W - 28}" stroke="${t.line}" stroke-width="1"/>`, bars = '', labs = '';
    cols.forEach((c, i) => {
      const cx = 28 + (W - 56) * (i + .5) / n, x = cx - w / 2; let y = B;
      c.segs.forEach((g, j) => { const h = g.v * U; if (j) y -= 4; y -= h; bars += bar(th, x, y, w, h, g.k, id, g.lab); });
      if (c.top) labs += txt(cx, y - 18, c.top, { c: t.tx, s: o.topS || 16, w: 500, a: 'middle' });
      if (c.lab) labs += txt(cx, B + 26, c.lab, { c: '#B7C5D2', s: 13, a: 'middle' });
      const k = c.segs[0].k; s += `<path d="M${cx - w / 2} ${B}H${cx + w / 2}" stroke="${HI[k]}" stroke-opacity=".5" stroke-width="1"/>`;
    });
    if (o.line) { const ly = B - o.line.v * U; s += `<path d="M${o.line.x0 || 28} ${ly}H${W - 28}" stroke="#B7C5D2" stroke-opacity=".45" stroke-dasharray="4 4"/>` + (o.line.txt || ''); if (o.line.lab) labs += o.line.lab(ly, t); }
    return s + bars + labs;
  }, [.2, .9, cols[0].segs[0].k]);
}
const N = (v, k, lab) => ({ v, k, lab });
const figValue = th => colChart(th, [
  { top: '1.50 ETH', lab: 'Today', segs: [N(1.2, 'fp', '1.20'), N(.3, 'vp', '0.30')] }, { top: '1.80 ETH', lab: 'Polaris grows', segs: [N(1.3, 'fp', '1.30'), N(.5, 'vp', '0.50')] },
  { top: '1.35 ETH', lab: 'ETH leaves the curve', segs: [N(1.2, 'fp', '1.20'), N(.15, 'vp', '0.15')] }, { top: '1.20 ETH', lab: 'Worst case', segs: [N(1.2, 'fp', '1.20')] }], { U: 104, H: 340 });
const figValue2 = th => colChart(th, [
  { top: '1.50 ETH', lab: 'Start', segs: [N(1.2, 'fp', '1.20'), N(.3, 'vp', '0.30')] }, { top: '1.80 ETH', lab: 'Deposits arrive', segs: [N(1.3, 'fp', '1.30'), N(.5, 'vp', '0.50')] },
  { top: '1.55 ETH', lab: 'Deposits leave', segs: [N(1.28, 'fp', '1.28'), N(.27, 'vp', '0.27')] }], { U: 104, H: 340 });
const figFloorLoan = th => colChart(th, [
  { top: '12 ETH', lab: 'Debt', segs: [N(12, 'n')] }, { top: '12 ETH', lab: 'Collateral today', segs: [N(12, 'fp')] }, { top: '13.2 ETH', lab: 'Collateral, floor 1.32', segs: [N(13.2, 'fp')] }], { U: 14, H: 320 });
const figMove = th => colChart(th, [
  { top: '5%', segs: [N(5, 'p', 'pETH')] }, { top: '25%', segs: [N(25, 'vp', 'vpETH')] }], { U: 8.4, H: 290, B: 262, w: 200 });
const figRatio = th => colChart(th, [
  { top: '300%', lab: 'At opening', segs: [N(300, 'u')] }, { top: '233%', lab: 'After peg buys', segs: [N(233, 'u')] }, { top: '187%', lab: 'After a 20% ETH drop', segs: [N(187, 'vp')] }],
  { U: .62, H: 300, x0: 70, line: { v: 115, x0: 74, lab: (ly, t) => txt(30, ly - 7, '115%', { c: t.tx, s: 12, w: 500 }) + txt(30, ly + 8, 'minimum', { c: t.sub, s: 11 }) } });
const figLiq = th => colChart(th, [
  { top: '$20,000', lab: 'Before the drop', segs: [N(20000, 'u', '$20,000')] }, { top: '$20,200', lab: 'After the liquidations', segs: [N(16000, 'u', '$16,000'), N(4200, 'p', '$4,200')] }],
  { U: .0105, H: 330, w: 200 });
const figLoops = th => colChart(th, ['Buy', 'Loop 1', 'Loop 2', 'Loop 3', 'Loop 4', 'Loop 5', 'Loop 6', 'Loop 7'].map((lab, i) => ({ lab, top: [10.0, 18.0, 24.4, 29.5, 33.6, 36.9, 39.5, 41.6][i].toFixed(1), segs: [N([10.0, 18.0, 24.4, 29.5, 33.6, 36.9, 39.5, 41.6][i], 'p')] })),
  { U: 4.2, H: 320, w: 54, topS: 14, line: { v: 50, lab: (ly, t) => txt(30, ly - 12, 'Limit Bob approaches, 50 fpETH', { c: t.sub, s: 13 }) } });

const MAP = {
  'Value of one pETH in ETH': figValue, 'Floor Loan collateral and debt': figFloorLoan, 'The same 0.075 ETH move': figMove, 'fpETH held after each round': figLoops,
  'Flows in and out of a USDp mint position': fig5s, 'Yield and interest over the period': fig6, 'Collateral ratio path': figRatio,
  'How peg buys and redemptions change a collateral-only position': fig8s, 'Positive carry with GOLDp, two routes': fig9s, 'Ways to hold GOLDp': fig10s,
  'A 20,000 USDp deposit before and after liquidations': figLiq, 'Arbitrage routes above and below peg': fig12s, 'Where minter interest goes': fig13s,
  'Value of one pETH in ETH, floor and premium': figValue2 };
document.querySelectorAll('figure > svg[role="img"]').forEach(old => {
  const label = old.getAttribute('aria-label'), f = MAP[label]; if (!f) return;
  const box = document.createElement('div'); box.innerHTML = f('C'); const svg = box.firstElementChild;
  svg.setAttribute('aria-label', label); svg.style.cssText = 'width:100%;height:auto;display:block';
  old.replaceWith(svg); svg.parentElement.classList.add('dc');
});
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); e.target.querySelectorAll('.rise').forEach((r, i) => r.style.transitionDelay = (i * 70) + 'ms'); io.unobserve(e.target); } }), { threshold: .3 });
document.querySelectorAll('figure.dc').forEach(f => io.observe(f));
document.querySelectorAll('figure.dc').forEach(f => f.addEventListener('scroll', () => f.classList.toggle('end', f.scrollLeft + f.clientWidth >= f.scrollWidth - 4), { passive: true }));
})();
