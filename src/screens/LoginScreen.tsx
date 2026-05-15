import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Dimensions,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AuthStackParamList } from '../types/navigation';
import { useAppDispatch } from '../store/hooks';
import { loginAction } from '../store/authActions';
import ApiService, { RoleMap, UserRole } from '../api/apiService';
import ScreenWrapper from '../components/ScreenWrapper';
import CustomAlert from '../components/CustomAlert';
import COLORS from '../constants/COLORS';
import IMAGES from '../constants/IMAGES';
import {
  horizontalScale,
  verticalScale,
  textScale,
  radiusScale,
} from '../utils/scale';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

type Props = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Login'>;
  route: RouteProp<AuthStackParamList, 'Login'>;
};

const LoginScreen: React.FC<Props> = ({ navigation, route }) => {
  const { role } = route.params;
  const dispatch = useAppDispatch();

  const [phone,        setPhone]        = useState('9503348237');
  const [password,     setPassword]     = useState('123456');
  const [loading,      setLoading]      = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe,   setRememberMe]   = useState(false);

  // ── Alert states ──
  const [successAlert,     setSuccessAlert]     = useState(false);
  const [errorAlert,       setErrorAlert]       = useState(false);
  const [wrongRoleAlert,   setWrongRoleAlert]   = useState(false);
  const [errorMessage,     setErrorMessage]     = useState('');
  const [wrongRoleMessage, setWrongRoleMessage] = useState('');

  // Stored temporarily so the Continue button inside the alert can use it
  const [pendingLoginData, setPendingLoginData] = useState<{
    token: string; userId: string; role: 'Customer' | 'Provider';
  } | null>(null);

 const handleLogin = async () => {
  if (!phone || !password) {
    setErrorMessage('Please fill in all fields.');
    setErrorAlert(true);
    return;
  }

  // Reverse lookup: UserRole → roleKey
  const roleKey = Object.entries(RoleMap).find(([, v]) => v === role)?.[0];
  if (!roleKey) {
    setErrorMessage('Invalid role selected.');
    setErrorAlert(true);
    return;
  }

  setLoading(true);
  try {
    const data = await ApiService.auth.login({
      phone,
      password,
      roleKey: Number(roleKey),  // ✅ now sent to backend
    });

    const returnedRole: UserRole | undefined = RoleMap[data.roleKey];

    if (!returnedRole) {
      setErrorMessage('Unknown role returned from server.');
      setErrorAlert(true);
      return;
    }

    if (returnedRole !== role) {
      setWrongRoleMessage(`This account is a ${returnedRole}, not a ${role}.`);
      setWrongRoleAlert(true);
      return;
    }

    setPendingLoginData({ token: data.token, userId: data.userId, role: returnedRole });
    setSuccessAlert(true);

  } catch (error: any) {
    const msg = error.response?.data || 'Login failed. Check your credentials.';
    setErrorMessage(typeof msg === 'string' ? msg : 'Something went wrong.');
    setErrorAlert(true);
  } finally {
    setLoading(false);
  }
};

  return (
    <ScreenWrapper
      statusBarStyle="light-content"
      statusBarColor="transparent"
      safeEdges={['bottom']}
      backgroundColor={COLORS.white}
      avoidKeyboard={true}
    >

      {/* ── IMAGE ── */}
      <View style={styles.imageContainer}>
        <Image
          source={IMAGES.auth.heroImage}
          style={styles.image}
          resizeMode="cover"
        />
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <LinearGradient
          colors={['transparent', COLORS.white]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.gradientOverlay}
        />
      </View>

      {/* ── FORM ── */}
      <View style={styles.card}>
        <Text style={styles.title}>Welcome back{'\n'}to MinuteMate</Text>

        <Text style={styles.label}>Phone number</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Enter your phone"
            placeholderTextColor={COLORS.gray}
            keyboardType="phone-pad"
            value={phone}
            maxLength={12}
            onChangeText={setPhone}
          />
        </View>

        <Text style={styles.label}>Password</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={[styles.input, styles.passwordInput]}
            placeholder="Enter your password"
            placeholderTextColor={COLORS.gray}
            secureTextEntry={!showPassword}
            value={password}
            maxLength={6}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowPassword(prev => !prev)}
            activeOpacity={0.7}
          >
            <Text style={styles.eyeIcon}>{showPassword ? '👁' : '🙈'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.optionsRow}>
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setRememberMe(prev => !prev)}
            activeOpacity={0.7}
          >
            <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
              {rememberMe && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.rememberText}>Remember me</Text>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.loginBtn, loading && styles.loginBtnDisabled]}
          onPress={handleLogin}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading
            ? <ActivityIndicator color={COLORS.white} />
            : <Text style={styles.loginBtnText}>Login</Text>
          }
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.registerRow}
          onPress={() => navigation.navigate('Register', { role })}
          activeOpacity={0.7}
        >
          <Text style={styles.registerText}>
            Don't have an account?{' '}
            <Text style={styles.registerLink}>Sign Up</Text>
          </Text>
        </TouchableOpacity>
      </View>

      {/* ── SUCCESS ALERT ── */}
      <CustomAlert
        visible={successAlert}
        onClose={() => setSuccessAlert(false)}
        image={IMAGES.illustrations.success}
        title="Login Successful! 🎉"
        description={`Welcome back! Logged in as ${pendingLoginData?.role}.`}
        closeOnBackdropPress={false}
        primaryButton={{
          text: 'Continue',
          onPress: async () => {
            setSuccessAlert(false);
            if (pendingLoginData) {
              await dispatch(loginAction(pendingLoginData) as any);
            }
          },
        }}
      />

      {/* ── WRONG ROLE ALERT ── */}
      <CustomAlert
        visible={wrongRoleAlert}
        onClose={() => setWrongRoleAlert(false)}
        image={IMAGES.illustrations.error}
        title="Wrong Account"
        description={wrongRoleMessage}
        primaryButton={{
          text: 'Go Back',
          onPress: () => setWrongRoleAlert(false),
        }}
      />

      {/* ── ERROR ALERT ── */}
      <CustomAlert
        visible={errorAlert}
        onClose={() => setErrorAlert(false)}
        image={IMAGES.illustrations.error}
        title="Login Failed"
        description={errorMessage}
        primaryButton={{
          text: 'Try Again',
          variant: 'danger',
          onPress: () => setErrorAlert(false),
        }}
      />

    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    height: SCREEN_HEIGHT * 0.42,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  backButton: {
    position: 'absolute',
    top: verticalScale(52),
    left: horizontalScale(20),
    width: horizontalScale(38),
    height: horizontalScale(38),
    borderRadius: radiusScale(19),
    backgroundColor: 'rgba(255,255,255,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: {
    fontSize: textScale(24),
    color: COLORS.black,
    marginTop: -verticalScale(2),
    fontWeight: '300',
  },
  gradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: SCREEN_HEIGHT * 0.22,
  },
  card: {
    marginTop: -verticalScale(20),
    paddingHorizontal: horizontalScale(24),
    paddingBottom: verticalScale(36),
    backgroundColor: COLORS.white,
  },
  title: {
    fontSize: textScale(26),
    fontWeight: '800',
    color: COLORS.black,
    textAlign: 'center',
    lineHeight: verticalScale(36),
    marginBottom: verticalScale(28),
  },
  label: {
    fontSize: textScale(13),
    fontWeight: '500',
    color: '#444441',
    marginBottom: verticalScale(6),
    marginTop: verticalScale(14),
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: radiusScale(14),
    backgroundColor: COLORS.lightGray,
    paddingHorizontal: horizontalScale(16),
  },
  input: {
    flex: 1,
    paddingVertical: verticalScale(14),
    fontSize: textScale(15),
    color: COLORS.black,
  },
  passwordInput: {
    paddingRight: horizontalScale(8),
  },
  eyeButton: {
    paddingLeft: horizontalScale(8),
    paddingVertical: verticalScale(10),
  },
  eyeIcon: {
    fontSize: textScale(16),
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: verticalScale(16),
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: horizontalScale(8),
  },
  checkbox: {
    width: horizontalScale(20),
    height: horizontalScale(20),
    borderRadius: radiusScale(5),
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  checkboxChecked: {
    backgroundColor: COLORS.primaryOrange,
    borderColor: COLORS.primaryOrange,
  },
  checkmark: {
    color: COLORS.white,
    fontSize: textScale(11),
    fontWeight: '700',
  },
  rememberText: {
    fontSize: textScale(13),
    color: COLORS.black,
  },
  forgotText: {
    fontSize: textScale(13),
    color: COLORS.primaryOrange,
    fontWeight: '500',
  },
  loginBtn: {
    backgroundColor: COLORS.primaryOrange,
    borderRadius: radiusScale(30),
    paddingVertical: verticalScale(16),
    alignItems: 'center',
    marginTop: verticalScale(28),
    elevation: 4,
    shadowColor: COLORS.primaryOrange,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  loginBtnDisabled: {
    opacity: 0.6,
  },
  loginBtnText: {
    color: COLORS.white,
    fontSize: textScale(16),
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  registerRow: {
    alignItems: 'center',
    marginTop: verticalScale(24),
  },
  registerText: {
    fontSize: textScale(14),
    color: COLORS.gray,
  },
  registerLink: {
    color: COLORS.primaryOrange,
    fontWeight: '600',
  },
});

export default LoginScreen;