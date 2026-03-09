import type { AureaParams, VisualMode, ColorPalette } from '../state/types';

const ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const BASE = BigInt(ALPHABET.length);

const VISUAL_MODES: VisualMode[] = ['cymatics', 'phyllotaxis', 'sacredGeometry'];
const PALETTES: ColorPalette[] = ['cosmos', 'earth', 'void'];

interface SeedState {
  params: AureaParams;
  visualMode: VisualMode;
  colorPalette: ColorPalette;
  seed: number;
}

function packToBytes(state: SeedState): Uint8Array {
  const buf = new ArrayBuffer(14);
  const view = new DataView(buf);

  // Byte 0: version
  view.setUint8(0, 1);

  // Quantize params to 10-bit (0-1023)
  const w = Math.round(state.params.warmth * 1023);
  const t = Math.round(state.params.tension * 1023);
  const d = Math.round(state.params.density * 1023);
  const m = Math.round(state.params.movement * 1023);
  const c = Math.round(state.params.chaos * 1023);
  const s = Math.round(state.params.space * 1023);

  // Pack 6 x 10-bit params = 60 bits into bytes 1-8
  // Byte 1-2: warmth(10) + tension high 6 bits
  view.setUint8(1, (w >> 2) & 0xff);
  view.setUint8(2, ((w & 0x03) << 6) | ((t >> 4) & 0x3f));
  // Byte 3: tension low 4 + density high 4
  view.setUint8(3, ((t & 0x0f) << 4) | ((d >> 6) & 0x0f));
  // Byte 4: density low 6 + movement high 2
  view.setUint8(4, ((d & 0x3f) << 2) | ((m >> 8) & 0x03));
  // Byte 5: movement low 8
  view.setUint8(5, m & 0xff);
  // Byte 6-7: chaos(10) + space high 6
  view.setUint8(6, (c >> 2) & 0xff);
  view.setUint8(7, ((c & 0x03) << 6) | ((s >> 4) & 0x3f));
  // Byte 8: space low 4 + mode(2) + palette(2)
  const modeIdx = VISUAL_MODES.indexOf(state.visualMode);
  const palIdx = PALETTES.indexOf(state.colorPalette);
  view.setUint8(8, ((s & 0x0f) << 4) | ((modeIdx & 0x03) << 2) | (palIdx & 0x03));

  // Bytes 9-12: seed (uint32)
  view.setUint32(9, state.seed >>> 0, false);

  // Byte 13: reserved
  view.setUint8(13, 0);

  return new Uint8Array(buf);
}

function unpackFromBytes(bytes: Uint8Array): SeedState {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

  // Skip version byte (0)

  const w = (view.getUint8(1) << 2) | (view.getUint8(2) >> 6);
  const t = ((view.getUint8(2) & 0x3f) << 4) | (view.getUint8(3) >> 4);
  const d = ((view.getUint8(3) & 0x0f) << 6) | (view.getUint8(4) >> 2);
  const m = ((view.getUint8(4) & 0x03) << 8) | view.getUint8(5);
  const c = (view.getUint8(6) << 2) | (view.getUint8(7) >> 6);
  const s = ((view.getUint8(7) & 0x3f) << 4) | (view.getUint8(8) >> 4);
  const modeIdx = (view.getUint8(8) >> 2) & 0x03;
  const palIdx = view.getUint8(8) & 0x03;
  const seed = view.getUint32(9, false);

  return {
    params: {
      warmth: w / 1023,
      tension: t / 1023,
      density: d / 1023,
      movement: m / 1023,
      chaos: c / 1023,
      space: s / 1023,
    },
    visualMode: VISUAL_MODES[modeIdx] || 'cymatics',
    colorPalette: PALETTES[palIdx] || 'cosmos',
    seed,
  };
}

function bytesToBase62(bytes: Uint8Array): string {
  let num = BigInt(0);
  for (const byte of bytes) {
    num = (num << BigInt(8)) | BigInt(byte);
  }
  if (num === BigInt(0)) return ALPHABET[0];

  let result = '';
  while (num > BigInt(0)) {
    result = ALPHABET[Number(num % BASE)] + result;
    num = num / BASE;
  }
  return result;
}

function base62ToBytes(str: string, byteLength: number): Uint8Array {
  let num = BigInt(0);
  for (const char of str) {
    const idx = ALPHABET.indexOf(char);
    if (idx === -1) throw new Error(`Invalid base62 character: ${char}`);
    num = num * BASE + BigInt(idx);
  }

  const bytes = new Uint8Array(byteLength);
  for (let i = byteLength - 1; i >= 0; i--) {
    bytes[i] = Number(num & BigInt(0xff));
    num = num >> BigInt(8);
  }
  return bytes;
}

export function encodeState(state: SeedState): string {
  const bytes = packToBytes(state);
  return bytesToBase62(bytes);
}

export function decodeState(encoded: string): SeedState {
  const bytes = base62ToBytes(encoded, 14);
  return unpackFromBytes(bytes);
}
