//Help Sheet For Other Developers: By Nikhil Kurle
// horizontalScale()  → paddingHorizontal, marginHorizontal, width
// verticalScale()    → paddingVertical, marginVertical, height, top, bottom
// textScale()        → fontSize, letterSpacing
// radiusScale()      → borderRadius
// iconScale()        → icon/avatar width & height
// spacingScale()     → gap, rowGap, columnGap, lineHeight

import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base design dimensions — built for iPhone 14 (375 x 812)
const BASE_WIDTH  = 375;
const BASE_HEIGHT = 812;

// ─────────────────────────────────────────────
// HORIZONTAL SCALE
// Use for: paddingHorizontal, marginHorizontal,
//          width, borderRadius, icon size
// Example: horizontalScale(24) → 24px on 375w phone,
//          ~28px on wider Android
// ─────────────────────────────────────────────
export const horizontalScale = (size: number): number => {
  return Math.round(
    PixelRatio.roundToNearestPixel((SCREEN_WIDTH / BASE_WIDTH) * size)
  );
};

// ─────────────────────────────────────────────
// VERTICAL SCALE
// Use for: paddingVertical, marginVertical,
//          height, top, bottom, image heights
// Example: verticalScale(60) → taller on tall phones,
//          smaller on compact phones
// ─────────────────────────────────────────────
export const verticalScale = (size: number): number => {
  return Math.round(
    PixelRatio.roundToNearestPixel((SCREEN_HEIGHT / BASE_HEIGHT) * size)
  );
};

// ─────────────────────────────────────────────
// TEXT SCALE (font sizes only)
// Uses factor 0.4 — fonts grow subtly, not aggressively
// on tablets or large phones
// Example: textScale(16) → 16 on iPhone 14,
//          ~17.5 on large Android, not 20+
// ─────────────────────────────────────────────
export const textScale = (size: number): number => {
  const scaled = (SCREEN_WIDTH / BASE_WIDTH) * size;
  return Math.round(
    PixelRatio.roundToNearestPixel(size + (scaled - size) * 0.4)
  );
};

// ─────────────────────────────────────────────
// RADIUS SCALE (border radius only)
// Uses factor 0.3 — corners grow very slightly
// so rounded cards don't look like circles on tablets
// Example: radiusScale(14) → stays close to 14
//          across all screen sizes
// ─────────────────────────────────────────────
export const radiusScale = (size: number): number => {
  const scaled = (SCREEN_WIDTH / BASE_WIDTH) * size;
  return Math.round(
    PixelRatio.roundToNearestPixel(size + (scaled - size) * 0.3)
  );
};

// ─────────────────────────────────────────────
// ICON SCALE
// Use for: icon width/height, avatar size,
//          button icon dimensions
// Scales uniformly based on width so icons stay square
// Example: iconScale(24) → crisp on all densities
// ─────────────────────────────────────────────
export const iconScale = (size: number): number => {
  return Math.round(
    PixelRatio.roundToNearestPixel((SCREEN_WIDTH / BASE_WIDTH) * size)
  );
};

// ─────────────────────────────────────────────
// SPACING SCALE
// Use for: gap, rowGap, columnGap, lineHeight
// Same as horizontalScale but named separately
// so intent is clear in layout code
// ─────────────────────────────────────────────
export const spacingScale = (size: number): number => {
  return Math.round(
    PixelRatio.roundToNearestPixel((SCREEN_WIDTH / BASE_WIDTH) * size)
  );
};