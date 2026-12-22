import type { Drawing, Style, ToolDef } from './types.ts';

export const BASE_STYLE: Style = {
  color: '#2962ff', width: 2, dash: 'solid', fillColor: '#2962ff', fillAlpha: 0,
  text: '', textColor: '#2962ff', fontSize: 13, bold: false, italic: false, extendLeft: false, extendRight: false,
};
/** Older versions stored a zero alpha even for strokes and candles that were always visible. */
export function restoreOpacity(type: string, style: Style) {
  if (style.customOpacity || style.fillAlpha !== 0) return;
  if (type === 'highlighter') style.fillAlpha = 0.4;
  if (type === 'ghostfeed' || type === 'barspattern') {
    style.fillAlpha = 0.85;
    if (style.color === BASE_STYLE.color && style.fillColor === BASE_STYLE.fillColor) {
      style.color = '#089981'; style.fillColor = '#f23645';
    }
  }
}
/** Fresh style for a tool: base ← chosen color ← tool defaults ← tool props ← user template. */
export function styleFor(def: ToolDef, color: string, template?: Partial<Style>): Style {
  const s: Style = { ...BASE_STYLE, color, fillColor: color, textColor: color, ...def.defaults };
  for (const p of def.props ?? []) s[p.key] = p.default;
  if (def.levels) s.levels = def.levels.map(l => ({ ...l }));
  const style = { ...s, ...structuredClone(template ?? {}) };
  restoreOpacity(def.id, style);
  return style;
}
export function setLineColor(d: Drawing, value: string) {
  d.style.color = value;
  for (const level of d.style.levels ?? []) level.color = value;
}
export function setFillColor(d: Drawing, value: string) {
  d.style.fillColor = value;
  if (!d.style.fillAlpha) d.style.fillAlpha = 0.2;
  if (d.style.levels) d.style.uniformFill = true;
  if ('bgOn' in d.style) d.style.bgOn = true;
}
