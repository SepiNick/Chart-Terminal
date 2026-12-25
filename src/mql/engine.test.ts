import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compileMql, runMql } from './engine.ts';
import { NEW_MQL4_EA, NEW_MQL5_EA, NEW_MQL5_INDICATOR } from './templates.ts';
import { ema } from '../indicators.ts';
import { readMqlSource } from './source-file.ts';

let seed = 11;
const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
const bars = Array.from({ length: 600 }, (_, i) => {
  const o = 1.1 + Math.sin(i / 20) * 0.01 + rnd() * 0.002, c = o + (rnd() - 0.5) * 0.004;
  return { time: 1_700_000_000 + i * 3600, open: o, high: Math.max(o, c) + rnd() * 0.001, low: Math.min(o, c) - rnd() * 0.001, close: c, volume: 100 + rnd() * 50 };
});
const opts = (dialect: 'mql4' | 'mql5') => ({ dialect, symbol: 'EURUSD', tfSec: 3600, digits: 5, spreadPoints: 10, account: { contractSize: 100000, minLot: 0.01, lotStep: 0.01 } });
const build = (name: string, src: string, extra: Record<string, string> = {}) => {
  const r = compileMql(name, { [name]: src, ...extra });
  assert.ok(r.ok, `${name}: ${r.errors.map(e => `${e.file}(${e.line},${e.col}) ${e.msg}`).join('; ')}`);
  return r;
};

test('imported MT4 and MT5 experts are identified after resolving their includes', async () => {
  const source = '#include "Events.mqh"\n';
  const bytes = Uint8Array.from([255, 254, ...Array.from(source).flatMap(ch => [ch.charCodeAt(0), 0])]);
  const decoded = await readMqlSource(new File([bytes], 'Imported.mq5'));
  assert.equal(decoded, source);
  assert.equal(build('Imported.mq5', decoded, { 'Events.mqh': 'void OnTimer() {}' }).kind, 'expert');
  assert.equal(build('Legacy.mq4', 'int start() { return 0; }').kind, 'expert');
  assert.equal(build('Helper.mq5', NEW_MQL5_INDICATOR).kind, 'indicator');
  assert.equal(build('Utility.mq5', 'void OnStart() {}').kind, 'script');
  await assert.rejects(readMqlSource(new File([new Uint8Array([0, 1, 0, 2])], 'Binary.mq5')));
});

test('MQL5 template expert trades through CTrade and iMA handles', () => {
  const r = build('MyExpert.mq5', NEW_MQL5_EA);
  const run = runMql(r.js!, bars, opts('mql5'));
  assert.equal(run.error, undefined, run.error);
  assert.equal(run.kind, 'expert');
  assert.ok(run.broker!.deals.length > 4, `deals: ${run.broker!.deals.length}`);
  assert.equal(run.equity.length, bars.length);
});

test('MQL4 template expert trades through OrderSend/OrderClose and iRSI', () => {
  const r = build('MyExpert4.mq4', NEW_MQL4_EA);
  const run = runMql(r.js!, bars, opts('mql4'));
  assert.equal(run.error, undefined, run.error);
  assert.equal(run.kind, 'expert');
  assert.ok(run.broker!.deals.length > 2, `deals: ${run.broker!.deals.length}`);
});

test('MQL4 and MQL5 timer-only experts run between quotes, with cancellation and no future prices', () => {
  const candles = [
    { time: 100, open: 100, high: 105, low: 98, close: 101, volume: 1 },
    { time: 160, open: 200, high: 205, low: 198, close: 201, volume: 1 },
    { time: 220, open: 300, high: 305, low: 298, close: 301, volume: 1 },
  ];
  for (const model of ['open', 'ohlc', 'close'] as const) {
    for (const dialect of ['mql4', 'mql5'] as const) {
      const r = build(dialect === 'mql4' ? 'Timer.mq4' : 'Timer.mq5', `
        int calls = 0;
        int OnInit() { PrintFormat("%d", TimeCurrent()); return EventSetTimer(20) ? 0 : 1; }
        void OnTimer() {
          PrintFormat("%d:%.0f", TimeCurrent(), iClose(Symbol(), Period(), 0));
          if (++calls == 3) EventKillTimer();
        }
        void OnDeinit(const int reason) { Print(calls); }
      `);
      const run = runMql(r.js!, candles, { ...opts(dialect), tfSec: 60, model });
      assert.equal(run.error, undefined);
      assert.equal(run.kind, 'expert');
      const previous = model === 'open' ? 100 : 101;
      const current = model === 'close' ? 201 : 200;
      assert.deepEqual(run.logs.map(x => x.msg), ['100', `120:${previous}`, `140:${previous}`, `160:${current}`, '3']);
    }
  }
});

test('MQL timer cadence can change within a callback and can stop the expert', () => {
  const input = bars.slice(0, 3).map((b, i) => ({ ...b, time: 100 + i * 2 }));
  const r = build('FastTimer.mq5', `
    int calls = 0;
    int OnInit() {
      if (EventSetTimer(0)) return 1;
      EventSetMillisecondTimer(250);
      return 0;
    }
    void OnTimer() {
      PrintFormat("%d:%d", GetLastError(), TimeCurrent());
      if (++calls == 1) EventSetTimer(1);
      if (calls == 3) ExpertRemove();
    }
  `);
  const run = runMql(r.js!, input, { ...opts('mql5'), tfSec: 2, model: 'open' });
  assert.equal(run.error, undefined);
  assert.deepEqual(run.logs.map(l => l.msg), ['4003:100', '4003:101', '4003:102']);
  assert.equal(run.equity.length, 2);
});

test('orders placed on MQL timer events retain the event timestamp and last quote', () => {
  const r = build('TimerTrade.mq5', `
    #include <Trade/Trade.mqh>
    CTrade trade;
    int OnInit() { EventSetTimer(20); return 0; }
    void OnTimer() { trade.Buy(0.01); EventKillTimer(); }
  `);
  const run = runMql(r.js!, bars.slice(0, 2), { ...opts('mql5'), model: 'open' });
  assert.equal(run.error, undefined);
  assert.equal(run.broker?.deals.length, 1);
  assert.equal(run.broker?.deals[0].time, bars[0].time + 20);
  assert.equal(run.broker?.deals[0].price, bars[0].open + 0.0001);
});

test('a very short timer stops at the backtest event budget', () => {
  const r = build('TimerBudget.mq5', `
    int OnInit() { EventSetMillisecondTimer(1); return 0; }
    void OnTimer() {}
  `);
  const run = runMql(r.js!, bars.slice(0, 2), { ...opts('mql5'), model: 'open' });
  assert.match(run.error ?? '', /Timer event limit exceeded/);
});

test('MQL5 template indicator fills buffers that match an EMA', () => {
  const r = build('MyIndicator.mq5', NEW_MQL5_INDICATOR);
  const run = runMql(r.js!, bars, opts('mql5'));
  assert.equal(run.error, undefined, run.error);
  assert.equal(run.kind, 'indicator');
  assert.equal(run.out.plots.length, 2);
  // template seeds with price[0], unlike indicators.ts which waits `length` bars: compare well after warm-up
  const ref = ema(bars.map(b => b.close), 9);
  const v = run.out.plots[0].values;
  assert.ok(Math.abs(v[500] - ref[500]!) < 1e-6, `${v[500]} vs ${ref[500]}`);
  assert.equal(run.out.plots[0].title, 'Fast');
});

test('MQL4 classic indicator with start(), IndicatorCounted and series buffers', () => {
  const src = `
#property indicator_separate_window
#property indicator_buffers 1
#property indicator_color1 Red
extern int Period_ = 10;
double Mom[];
int init() { SetIndexBuffer(0, Mom); SetIndexStyle(0, DRAW_LINE); IndicatorShortName("Mom(" + Period_ + ")"); return(0); }
int start()
{
   int counted = IndicatorCounted();
   int limit = Bars - counted - 1;
   for(int i = limit; i >= 0; i--)
   {
      if(i + Period_ >= Bars) continue;
      Mom[i] = Close[i] - Close[i + Period_];
   }
   return(0);
}`;
  const r = build('Mom.mq4', src);
  const run = runMql(r.js!, bars, opts('mql4'));
  assert.equal(run.error, undefined, run.error);
  assert.equal(run.kind, 'indicator');
  assert.equal(run.out.meta.overlay, false);
  const v = run.out.plots[0].values;
  assert.ok(Math.abs(v[300] - (bars[300].close - bars[290].close)) < 1e-12);
  assert.equal(run.out.meta.shorttitle, 'Mom(10)');
});

test('include files, classes, structs, enums and inputs work together', () => {
  const lib = `
enum Mode { ModeFast = 0, ModeSlow = 1 };
struct Signal { int dir; double price; };
class Counter { private: int n; public: Counter() { n = 0; } void Add() { n++; } int Get() { return n; } };
double Mid(double a, double b) { return (a + b) / 2; }`;
  const ea = `
#include "Utils.mqh"
input Mode   Speed = ModeSlow;
input int    Every = 50;
Counter c;
Signal last;
int OnInit() { return INIT_SUCCEEDED; }
void OnTick()
{
   c.Add();
   if(c.Get() % Every == 0) { last.dir = Speed == ModeFast ? 1 : -1; last.price = Mid(SymbolInfoDouble(_Symbol, SYMBOL_BID), SymbolInfoDouble(_Symbol, SYMBOL_ASK)); Print("tick ", c.Get(), " dir ", last.dir); }
}`;
  const r = build('Combo.mq5', ea, { 'Utils.mqh': lib });
  const run = runMql(r.js!, bars.slice(0, 120), { ...opts('mql5'), inputs: { Speed: 'ModeFast', Every: 100 } });
  assert.equal(run.error, undefined, run.error);
  const prints = run.logs.filter(l => l.level === 'print').map(l => l.msg);
  assert.ok(prints.some(m => /tick 100 dir 1/.test(m)), prints.join(' | '));
  assert.deepEqual(run.out.inputs.map(i => i.id), ['Speed', 'Every']);
  assert.deepEqual(run.out.inputs[0].options, ['ModeFast', 'ModeSlow']);
});

test('compile errors carry file and line', () => {
  const r = compileMql('Bad.mq5', { 'Bad.mq5': 'int OnInit() {\n  int x = ;\n  return 0;\n}' });
  assert.equal(r.ok, false);
  assert.equal(r.errors[0].line, 2);
  assert.equal(r.errors[0].file, 'Bad.mq5');
});
