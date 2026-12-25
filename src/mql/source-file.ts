/** MetaEditor can save source as UTF-8, BOM-marked UTF-16, or Windows ANSI text. */
export async function readMqlSource(file: Pick<File, 'arrayBuffer'>): Promise<string> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const le = bytes[0] === 255 && bytes[1] === 254;
  const be = bytes[0] === 254 && bytes[1] === 255;
  let source: string;
  try {
    source = new TextDecoder(le ? 'utf-16le' : be ? 'utf-16be' : 'utf-8', { fatal: true }).decode(bytes);
  } catch (error) {
    if (le || be || (bytes[0] === 239 && bytes[1] === 187 && bytes[2] === 191)) throw error;
    source = new TextDecoder('windows-1252').decode(bytes);
  }
  if (!source.trim() || source.includes('\u0000')) throw new Error('Empty or invalid MQL source file');
  return source;
}
