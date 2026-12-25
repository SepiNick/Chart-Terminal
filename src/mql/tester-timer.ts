import { MqlError, type Dialect, type Rt } from './contract.ts';
import { num, setErr } from './lib/util.ts';

const EVENT_LIMIT = 100_000;

/** Drive the EA's single timer from historical time, without scheduling browser timers. */
export function installTesterTimer(rt: Rt, dialect: Dialect, nowMs: () => number) {
  let interval = 0;
  let next = 0;
  let events = 0;

  const set = (duration: unknown, scale: number) => {
    const time = Math.trunc(num(duration));
    if (!Number.isFinite(time) || time < 1 || time > 0x7fff_ffff) {
      setErr(rt, dialect === 'mql4' ? 4051 : 4003);
      return false;
    }
    interval = time * scale;
    next = nowMs() + interval;
    return true;
  };
  rt.EventSetTimer = (seconds: unknown) => set(seconds, 1000);
  rt.EventSetMillisecondTimer = (milliseconds: unknown) => set(milliseconds, 1);
  rt.EventKillTimer = () => { interval = 0 };

  return {
    dispatch(through: number, stopped: () => boolean, onTimer: (timeMs: number) => void) {
      while (interval && next <= through && !stopped()) {
        if (++events > EVENT_LIMIT) throw new MqlError(`Timer event limit exceeded (${EVENT_LIMIT}). Increase the timer interval or shorten the test.`);
        const due = next;
        // The callback may replace or cancel the timer.
        next += interval;
        onTimer(due);
      }
    },
  };
}
