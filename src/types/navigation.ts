
// This file defines the types for the navigation parameters used in the app.

export type AuthStackParamList = {
  RoleSelect: undefined;                                   // no params needed
  Login:    { role: 'Customer' | 'Provider' };            // must pass role
  Register: { role: 'Customer' | 'Provider' };            // must pass role
};

//Customer Bottom Tabs after Customer logs in
// All undefined because tab screens don't need params
// Params will be passed via nested stack navigators later Changes By --> Mr.Nikhil Kurle
export type CustomerTabParamList = {
  CustomerHome:     undefined;
  CustomerBookings: undefined;
  CustomerProfile:  undefined;
};

//Provider Bottom Tabs after Provider logs  Changes By --> Mr.Nikhil Kurle
export type ProviderTabParamList = {
  ProviderHome:    undefined;
  ProviderJobs:    undefined;
  ProviderProfile: undefined;
};

export type CustomerStackParamList = {
  CustomerTabs: undefined;
  AvailableWorkers: { serviceType: string; serviceName: string };
  // Add any other stack screens here as you build them
};