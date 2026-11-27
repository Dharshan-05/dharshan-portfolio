/**
 * DHARSHAN.SYS — THE THREE-COLOUR DESIGN LAW
 * 
 * STRICT SYSTEM TOKENS:
 * 1. BLACK FAMILY: #000000, #050505, #090909, #111111
 * 2. SILVER FAMILY: #777777, #929292, #B8B8B8, #D8D8D8, #E5E5E5
 * 3. CRIMSON FAMILY: #8F001F, #B20D35, #DC143C, #F0204F
 * 
 * There must never be a fourth colour.
 */

export const THEME_COLORS = {
  black: {
    void: '#000000',
    obsidian: '#050505',
    deep: '#090909',
    surface: '#111111',
  },
  silver: {
    dim: '#777777',
    muted: '#929292',
    subtle: '#B8B8B8',
    pure: '#D8D8D8',
    bright: '#E5E5E5',
    specular: '#FFFFFF', // allowed pure white specular reflection
  },
  crimson: {
    dark: '#8F001F',
    deep: '#B20D35',
    vibrant: '#DC143C',
    laser: '#F0204F',
  },
  glass: {
    surface: 'rgba(9, 9, 9, 0.75)',
    surfaceElevated: 'rgba(17, 17, 17, 0.88)',
    borderSubtle: 'rgba(229, 229, 229, 0.12)',
    borderBright: 'rgba(240, 240, 240, 0.28)',
    crimsonSurface: 'rgba(143, 0, 31, 0.16)',
    crimsonBorder: 'rgba(220, 20, 60, 0.38)',
    crimsonGlow: 'rgba(240, 32, 79, 0.22)',
  },
} as const;

export type ThemeColors = typeof THEME_COLORS;

export const ALLOWED_HEX_SET = new Set([
  // Black
  '#000000', '#050505', '#090909', '#111111', '#191919',
  // Silver
  '#737373', '#777777', '#929292', '#B0B0B0', '#B8B8B8', '#C4C4C4', '#D8D8D8', '#E5E5E5', '#F0F0F0', '#FFFFFF',
  // Crimson
  '#720018', '#8F001F', '#980020', '#B20D35', '#B30D35', '#DC143C', '#ED244D', '#F0204F'
].map(c => c.toLowerCase()));
