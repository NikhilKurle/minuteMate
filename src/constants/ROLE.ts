import { UserRole } from "../types/Requests_Types/requests";


export const RoleMap: Record<number, UserRole> = {
  1: 'Admin',
  2: 'Customer',
  3: 'Provider',
};

export const RoleKeyMap: Record<UserRole, number> = {
  Admin: 1,
  Customer: 2,
  Provider: 3,
};