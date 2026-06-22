// ─────────────────────────────────────────────────────────────
// IMAGES.ts — Single source of truth for all media assets
//
// HOW TO USE:
//   import IMAGES from '../constants/IMAGES';
//   <Image source={IMAGES.auth.heroImage} />
//   <FastImage source={IMAGES.gifs.success} />
//
// HOW TO ADD NEW IMAGE:
//   1. Drop the file into the correct folder under src/assets/
//   2. Add one line here under the right section
//   That's it — no hunting for require() paths across screens
// ─────────────────────────────────────────────────────────────

const IMAGES = {

  auth: {
    heroImage:  require('../assets/images/homeScreenImg.jpeg'),
  },

  icons: {
    // example:
    // star:       require('../assets/icons/star.png'),
    // verified:   require('../assets/icons/verified.png'),
  },    
  headerimgs: {
    // example:
     headerBg:   require('../assets/images/headerImages/headerbg.png'),
  },
  // ── ILLUSTRATIONS ──
  // Larger decorative images used in empty states, onboarding etc.
  illustrations: {
    // example:
    // emptyBookings:  require('../assets/illustrations/empty_bookings.png'),
    // noInternet:     require('../assets/illustrations/no_internet.png'),
    success:        require('../assets/illustrations/success.gif'),
    error:          require('../assets/illustrations/error.gif'),
  },


  // ── LOGOS ──
  logos: {
    // example:
    // appIcon:    require('../assets/logos/app_icon.png'),
    // splash:     require('../assets/logos/splash.png'),
  },

} as const;

export default IMAGES;