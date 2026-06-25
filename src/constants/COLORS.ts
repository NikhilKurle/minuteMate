// src/constants/COLORS.ts
// ─────────────────────────────────────────────────────────
// MinuteMate Brand Color System
// Usage: import COLORS from '../constants/COLORS';
//        then use COLORS.primary, COLORS.textDark, etc.
// ─────────────────────────────────────────────────────────

const COLORS = {
  // ── Brand
  primary:        '#185FA5',   // Main blue — buttons, links, accents
  primaryLight:   '#EAF2FB',   // Light blue — backgrounds, cards
  primaryDark:    '#0F3F73',   // Dark blue — pressed states, headers

  // ── Semantic
  success:        '#27AE60',   // Booking confirmed, payment success
  successLight:   '#E9F7EF',
  warning:        '#F39C12',   // Pending status, alerts
  warningLight:   '#FEF9E7',
  danger:         '#E74C3C',   // Errors, cancellations, logout
  dangerLight:    '#FDEDEC',

  // ── Neutrals
  textDark:       '#1A1A2E',   // Primary text — headings
  textMedium:     '#4A4A68',   // Secondary text — subtitles
  textLight:      '#9B9BB4',   // Placeholder text, hints
  textWhite:      '#FFFFFF',

  // ── Backgrounds
  bgPrimary:      '#F5F7FA',   // Main screen background
  bgCard:         '#FFFFFF',   // Card / modal background
  bgDark:         '#1A1A2E',   // Dark mode base (future use)

  // ── Borders & Dividers
  border:         '#E2E8F0',   // Input borders, card borders
  divider:        '#EDF2F7',   // List separators

  // ── Status Pills (Booking status colors)
  statusPending:  '#F39C12',
  statusConfirmed:'#185FA5',
  statusInProgress:'#8E44AD',
  statusCompleted:'#27AE60',
  statusCancelled:'#E74C3C',
  statusNoShow:   '#7F8C8D',

  // ── Transparent / Overlay
  overlay:        'rgba(26, 26, 46, 0.5)',
  transparent:    'transparent',

  white: '#FFFFFF',
  offwhite:'#FAF9F6',
  black: '#111111',
  gray: '#7D7D7D',
  lightGray: '#DCDCDC',

  primaryOrange: '#FF8A00',
  primaryBlue: '#185FA5',

  lightBackground: '#F8F8F8',

  //--Brand Visual Colors--
  brandOrange:'#FF7200',
  brandPrimaryBlue:'#0068F2',
  brandSecondaryBlue:'#00A3FE',
  brandYellow:'#FFCC00',

  //--Error Visual Colors--
  errorText:'#ff3333',

};

export default COLORS;