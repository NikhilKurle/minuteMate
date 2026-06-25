// src/constants/STRINGS.ts
// ─────────────────────────────────────────────────────────
// MinuteMate App Strings
// Usage: import STRINGS from '../constants/STRINGS';
//        then use STRINGS.auth.loginTitle
// ─────────────────────────────────────────────────────────

const STRINGS = {
  app: {
    name:           'MinuteMate',
    tagline:        'Home services, on demand',
  },

  roles: {
    customer:       'Customer',
    provider:       'Service Provider',
    customerSub:    'Book home services instantly',
    providerSub:    'Earn by offering your skills',
  },

  auth: {
    loginTitle:     'Welcome Back',
    loginSub:       'Login to continue',
    registerTitle:  'Create Account',
    registerSub:    'Join MinuteMate today',

    phonePlaceholder:   'Phone Number',
    namePlaceholder:    'Full Name',
    emailPlaceholder:   'Email (optional)',
    passwordPlaceholder:'Password',
    confirmPlaceholder:'Confirm Password',

    loginBtn:       'Login',
    registerBtn:    'Create Account',
    loggingIn:      'Logging in...',
    registering:    'Creating account...',

    noAccount:      "Don't have an account? ",
    hasAccount:     'Already have an account? ',
    signUpLink:     'Sign Up',
    signInLink:     'Sign In',
    forgotPassword: 'Forgot Password?',
  },

  home: {
    customerGreeting:   'Good morning',   // append user name
    providerGreeting:   'Hello',
    categoriesTitle:    'Our Services',
    recentBookings:     'Recent Bookings',
    noBookings:         'No bookings yet',
    seeAll:             'See All',
    goOnline:           'Go Online',
    goOffline:          'Go Offline',
    onlineStatus:       'You are Online',
    offlineStatus:      'You are Offline',
  },

  booking: {
    newBooking:         'Book a Service',
    selectProvider:     'Choose Provider',
    scheduleTitle:      'Schedule',
    confirmTitle:       'Confirm Booking',
    confirmBtn:         'Confirm & Pay',
    myBookings:         'My Bookings',
    noProviders:        'No providers available',
    notesPlaceholder:   'Any special instructions?',
  },

  status: {
    Pending:            'Pending',
    Confirmed:          'Confirmed',
    InProgress:         'In Progress',
    Completed:          'Completed',
    Cancelled:          'Cancelled',
    NoShow:             'No Show',
  },

  errors: {
    generic:            'Something went wrong. Please try again.',
    network:            'No internet connection.',
    invalidPhone:       'Enter a valid 10-digit mobile number.',
    invalidPassword:    'Password must be at least 6 characters.',
    nameRequired:       'Name is required.',
    loginFailed:        'Invalid phone or password.',
    sessionExpired:     'Session expired. Please login again.',
  },

  actions: {
    retry:              'Retry',
    cancel:             'Cancel',
    confirm:            'Confirm',
    logout:             'Logout',
    edit:               'Edit',
    save:               'Save',
    back:               'Back',
    loading:            'Loading...',
  },
};

export default STRINGS;