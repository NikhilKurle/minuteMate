// Defines the screens in the auth flow and what params they accept
// TypeScript uses this to catch mistakes — e.g. navigating to a screen
// with wrong params will show an error before you even run the app

export type AuthStackParamList = {
  RoleSelect: undefined;                                   // no params needed
  Login:    { role: 'Customer' | 'Provider' };            // must pass role
  Register: { role: 'Customer' | 'Provider' };            // must pass role
};