import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppDispatch } from './store';
import { setCredentials, clearCredentials, setLoading } from './slices/authSlice';

// ✅ Shared role type
type UserRole = 'Admin' | 'Customer' | 'Provider';

export const restoreSession = () => async (dispatch: AppDispatch) => {
  try {
    const token  = await AsyncStorage.getItem('token');
    const userId = await AsyncStorage.getItem('userId');
    const role   = await AsyncStorage.getItem('role');
    if (token && userId && role) {
      dispatch(setCredentials({ token, userId, role: role as UserRole }));
    } else {
      dispatch(setLoading(false));
    }
  } catch {
    dispatch(setLoading(false));
  }
};

export const loginAction = (data: {
  token:  string;
  userId: string;
  role:   UserRole;   // ✅ Admin | Customer | Provider
}) => async (dispatch: AppDispatch) => {
  await AsyncStorage.setItem('token',  data.token);
  await AsyncStorage.setItem('userId', data.userId);
  await AsyncStorage.setItem('role',   data.role);
  dispatch(setCredentials(data));
};

export const logoutAction = () => async (dispatch: AppDispatch) => {
  await AsyncStorage.multiRemove(['token', 'userId', 'role']);
  dispatch(clearCredentials());
};