import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BASIC_TOOLS } from './basic.ts';
import { parallelRails, LINE_TOOLS } from './lines.ts';
import type { Drawing, Geo, Renderer, XY } from './types.ts';
import { ALL_TOOLS } from './index.ts';
import { setFillColor, setLineColor, styleFor } from './style.ts';

for (const type of ['long', 'short']) test(type + ' uses saved fills and hides labels on deselection', () => {
  const tool = BASIC_TOOLS.find(t => t.id === type)!;
  const d = { type, style: { fillColor: '#112233', stopColor: '#ff1122', fillAlpha: 0.4 },
    pts: [{ t: 0, p: 100 }, { t: 4, p: 110 }, { t: 4, p: 95 }] } as Drawing;
  for (const W of [320, 960]) for (const selected of [true, false]) {
    const geo = { logical: Number, bars: [], fmt: String, W } as unknown as Geo;
    const colors: unknown[] = [];
    const labels: string[] = [];
    const r = { selected, fill: (hex: string, a: number) => colors.push([hex, a]),
      rect() {}, hline() {}, label(text: string) { labels.push(text) } } as unknown as Renderer;
    tool.draw(r, d, [[0, 100], [40, 90], [40, 105]], geo);
    assert.deepEqual(colors, [['#112233', 0.4], ['#ff1122', 0.4]]);
    assert.equal(labels.length, selected ? 3 : 0);
    if (selected) assert.equal(labels[2].includes('Notional'), W >= 480);
  }
});

test('long parallel channel on a log axis agrees with the alert and third handle', () => {
  const g = { x: Number, y: Math.log, p: Math.exp } as unknown as Geo;
  const pts = [{ t: -40000, p: 1 }, { t: 40000, p: 10000 }, { t: 0, p: 200 }];
  const [[a,b],[c,d]] = parallelRails(pts.map(p => [p.t, g.y(p.p)] as XY));
  assert.ok(Math.abs((b[1]-a[1])-(d[1]-c[1])) < 1e-10);
  const channel = LINE_TOOLS.find(t => t.id === 'parallel')!;
  assert.ok(Math.abs(channel.priceAt!({ pts } as Drawing, 0, g)! - 200) < 1e-8);
});
test('vertical channel translates horizontally', () => {
  assert.deepEqual(parallelRails([[1, 2], [1, 10], [4, 8]])[1], [[4, 2], [4, 10]]);
});

test('weekly BTC footprint with a large log-price range keeps the dashed median parallel', () => {
  // Scale and approximate handle positions from the 1w footprint regression.
  const y = (price: number) => 248 - 440 * Math.log(price / 126208.50);
  const a: XY = [864, y(126208.50)], b: XY = [1439, y(49000)], c: XY = [1211, y(33500)];
  const lines: [XY, XY][] = [];
  const render = { line: (from: XY, to: XY) => lines.push([from, to]) } as unknown as Renderer;
  const tool = LINE_TOOLS.find(t => t.id === 'parallel')!;
  tool.draw(render, { style: { midline: true, extendRight: true, fillAlpha: 0 } } as Drawing, [a,b,c], { W: 1544 } as Geo);
  assert.equal(lines.length, 3);
  const at = ([u,v]: [XY,XY], x: number) => u[1] + (v[1]-u[1]) * (x-u[0]) / (v[0]-u[0]);
  const gap = at(lines[1], c[0]) - at(lines[0], c[0]);
  assert.ok(Math.abs(at(lines[1], c[0]) - c[1]) < 1e-8);
  for (const x of [864, 1211, 1439, 1544, 3088]) {
    assert.ok(Math.abs(at(lines[1], x) - at(lines[0], x) - gap) < 1e-8);
    assert.ok(Math.abs(at(lines[2], x) - at(lines[0], x) - gap / 2) < 1e-8);
  }
});


const bars = Array.from({ length: 60 }, (_, i) => ({
  time: (i+1)*60, open: 100+i, low: 98+i, high: 104+i, close: 102+i, volume: 1000+i,
}));
const geo: Geo = {
  bars, W: 600, H: 400, tfSec: 60, barWidth: 10, fmt: p => p.toFixed(2),
  logical: t => t/60-1, timeAt: l => (l+1)*60, x: t => t/6, t: x => x*6, y: p => 600-p*4, p: y => (600-y)/4,
};

for (const tool of ALL_TOOLS) test(tool.id + ': edits survive saving and rendering a fresh drawing', () => {
  const anchors = Array.from({ length: tool.points || 8 }, (_, i) => ({ t: (i*5+4)*60, p: 100+i*3+(i%2)*18 }));
  const d: Drawing = { id: 1, type: tool.id, style: styleFor(tool, '#2962ff'), pts: anchors };
  if (tool.build) d.pts = tool.build(anchors, geo, d);
  setLineColor(d, '#ac42d5');
  setFillColor(d, '#31a475');
  Object.assign(d.style, { width: 3, fillAlpha: 0.36, dash: 'dashed', textColor: '#bb7744', fontSize: 16 });
  if (d.style.levels?.length) d.style.levels[0].color = '#ee7722';
  const restored = styleFor(tool, '#000000', JSON.parse(JSON.stringify(d.style)));
  assert.deepEqual(restored, d.style);
  if (restored.levels) assert.notEqual(restored.levels, d.style.levels);
  const pts: XY[] = d.pts.map(p => [geo.x(p.t),geo.y(p.p)]);
  // Capture primitive calls without a browser canvas, rejecting non-finite coordinates.
  const calls: string[] = [];
  const target = { style: restored, selected: true, ctx: {
    save() {}, restore() {}, measureText: (s: string) => ({ width: s.length * 8 }),
  } };
  const renderer = new Proxy(target, {
    get(obj, key) {
      if (key in obj) return Reflect.get(obj, key);
      return (...args: unknown[]) => {
        for (const n of args.flat(2)) if (typeof n === 'number') assert.ok(Number.isFinite(n));
        calls.push(String(key));
        if (key === 'text') return [0, 0, 80, 20];
        if (key === 'fill') return args[0] ?? restored.fillColor;
      };
    },
  }) as unknown as Renderer;
  tool.draw(renderer, { ...d, style: restored }, pts, geo);
  assert.ok(calls.length > 0);
});

test('level edits are isolated and a chosen zero opacity stays transparent', () => {
  const fib = ALL_TOOLS.find(t => t.id === 'fib')!;
  const old = styleFor(fib, '#123456'), fresh = styleFor(fib, '#123456');
  setLineColor({ type: fib.id, pts: [], style: fresh, id: 1 }, '#ff22aa');
  assert.ok(fresh.levels!.every(l => l.color === '#ff22aa'));
  assert.notDeepEqual(old.levels, fresh.levels);
  for (const tool of ALL_TOOLS.filter(t => ['highlighter','barspattern','ghostfeed'].includes(t.id))) {
    assert.ok(styleFor(tool, '#113344', { fillAlpha: 0 }).fillAlpha > 0);
    assert.equal(styleFor(tool, '#113344', { fillAlpha: 0, customOpacity: true }).fillAlpha, 0);
  }
});
