
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Dimensions, View, Text, TouchableOpacity, TextInput, ActivityIndicator, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useLoginMutation } from '../api/apiService';
import CustomAlert from '../components/CustomAlert';
import ScreenWrapper from '../components/ScreenWrapper';
import COLORS from '../constants/COLORS';
import IMAGES from '../constants/IMAGES';
import { RoleKeyMap, RoleMap } from '../constants/ROLE';
import { loginAction } from '../store/authActions';
import { useAppDispatch } from '../store/hooks';
import { AuthStackParamList } from '../types/navigation';
import { UserRole } from '../types/Requests_Types/requests';
import { verticalScale, horizontalScale, radiusScale, textScale } from '../utils/scale';

// ==========================================
// SCREEN CONFIGURATION
// ==========================================

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

type Props = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Login'>;
  route: RouteProp<AuthStackParamList, 'Login'>;
};

// ==========================================
// LOGIN SCREEN
// ==========================================

const LoginScreen: React.FC<Props> = ({ navigation, route }) => {
  const { role } = route.params;

  const dispatch = useAppDispatch();

  // ==========================================
  // RTK QUERY
  // ==========================================

  const [login, { isLoading: loading }] = useLoginMutation();

  // ==========================================
  // FORM STATES
  // ==========================================

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // ==========================================
  // ALERT STATES
  // ==========================================

  const [successAlert, setSuccessAlert] = useState(false);
  const [errorAlert, setErrorAlert] = useState(false);
  const [wrongRoleAlert, setWrongRoleAlert] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const [wrongRoleMessage, setWrongRoleMessage] = useState('');

  // ==========================================
  // PENDING LOGIN DATA
  // ==========================================

  const [pendingLoginData, setPendingLoginData] = useState<{
    token: string;
    userId: string;
    role: 'Customer' | 'Provider';
  } | null>(null);

  // ==========================================
  // ERROR HANDLER
  // ==========================================

  const getErrorMessage = (error: unknown): string => {
    if (
      typeof error === 'object' &&
      error !== null &&
      'data' in error
    ) {
      const responseData = error.data;

      if (typeof responseData === 'string') {
        return responseData;
      }

      if (
        typeof responseData === 'object' &&
        responseData !== null &&
        'message' in responseData &&
        typeof responseData.message === 'string'
      ) {
        return responseData.message;
      }
    }

    return 'Login failed. Check your credentials.';
  };

  // ==========================================
  // LOGIN HANDLER
  // ==========================================

  const handleLogin = async () => {
    if (!phone || !password) {
      setErrorMessage('Please fill in all fields.');
      setErrorAlert(true);
      return;
    }

    // Convert selected role into roleKey
    const roleKey = RoleKeyMap[role as UserRole];

    if (!roleKey) {
      setErrorMessage('Invalid role selected.');
      setErrorAlert(true);
      return;
    }

    try {
      // RTK Query Login API
      const data = await login({
        phone,
        password,
        roleKey,
      }).unwrap();

      // Validate returned role
      const returnedRole: UserRole | undefined =
        RoleMap[data.roleKey];

      if (!returnedRole) {
        setErrorMessage('Unknown role returned from server.');
        setErrorAlert(true);
        return;
      }

      // Check selected role against backend role
      if (returnedRole !== role) {
        setWrongRoleMessage(
          `This account is a ${returnedRole}, not a ${role}.`
        );

        setWrongRoleAlert(true);
        return;
      }

      // This login flow supports Customer and Provider sessions.
      if (
        returnedRole !== 'Customer' &&
        returnedRole !== 'Provider'
      ) {
        setErrorMessage('This account type is not supported.');
        setErrorAlert(true);
        return;
      }

      // Store login response temporarily
      setPendingLoginData({
        token: data.token,
        userId: data.userId,
        role: returnedRole,
      });

      setSuccessAlert(true);

    } catch (error: unknown) {
      setErrorMessage(getErrorMessage(error));
      setErrorAlert(true);
    }
  };

  // ==========================================
  // SCREEN UI
  // ==========================================

  return (
    <ScreenWrapper
      statusBarStyle="dark-content"
      statusBarColor={COLORS.white}
      safeEdges={['bottom']}
      backgroundColor={COLORS.white}
      avoidKeyboard={true}
    >
      <View style={styles.card}>

        <Text style={styles.title}>Sign In</Text>

        <Text style={styles.subtitle}>
          MinuteMate is a platform that connects you with reliable
          {'\n'}
          Nearby service providers.
        </Text>

        <Text style={styles.subtitle}>
          For Demo Login use: {'\n'}
          Customer: 6666666666 / Cris07@yopma {'\n'}
          Provider: 8888888888 / Provider@888 {'\n'}
        </Text>

        {/* SOCIAL LOGIN */}

        <View style={styles.socialRow}>

          <TouchableOpacity
            style={styles.socialButton}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons
              name="apple"
              size={24}
              color="#000000"
            />

            <Text style={styles.socialText}>
              Apple
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.socialButton}
            activeOpacity={0.8}
          >
            <Ionicons
              name="logo-google"
              size={22}
              color="#EA4335"
            />

            <Text style={styles.socialText}>
              Google
            </Text>
          </TouchableOpacity>

        </View>

        {/* OR DIVIDER */}

        <View style={styles.orRow}>
          <View style={styles.line} />

          <Text style={styles.orText}>
            Or
          </Text>

          <View style={styles.line} />
        </View>

        {/* PHONE INPUT */}

        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            placeholderTextColor={COLORS.textMedium}
            value={phone}
            onChangeText={setPhone}
            maxLength={10}
            keyboardType="phone-pad"
          />
        </View>

        {/* PASSWORD INPUT */}

        <View
          style={[
            styles.inputWrapper,
            styles.passwordWrapper,
          ]}
        >
          <TextInput
            style={[styles.input, styles.passwordInput]}
            placeholder="Password"
            placeholderTextColor={COLORS.textMedium}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() =>
              setShowPassword(prev => !prev)
            }
          >
            <Ionicons
              name={
                showPassword
                  ? 'eye-outline'
                  : 'eye-off-outline'
              }
              size={22}
              color={COLORS.textMedium}
            />
          </TouchableOpacity>
        </View>

        {/* LOGIN OPTIONS */}

        <View style={styles.optionsRow}>

          <TouchableOpacity activeOpacity={0.8}>
            <Text style={styles.otpText}>
              Login With OTP
            </Text>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.8}>
            <Text style={styles.forgotText}>
              Forget Password?
            </Text>
          </TouchableOpacity>

        </View>

        <View style={styles.buttonSpacer} />

        {/* LOGIN BUTTON */}

        <TouchableOpacity
          style={[
            styles.loginBtn,
            loading && styles.loginBtnDisabled,
          ]}
          onPress={handleLogin}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.loginBtnText}>
              Log In
            </Text>
          )}
        </TouchableOpacity>

        {/* REGISTER NAVIGATION */}

        <TouchableOpacity
          style={styles.registerRow}
          onPress={() =>
            navigation.navigate('Register', {
              role,
            })
          }
        >
          <Text style={styles.registerText}>
            Don’t have account?{' '}
            <Text style={styles.registerLink}>
              Sign Up
            </Text>
          </Text>
        </TouchableOpacity>

        {/* =====================================
            SUCCESS ALERT
        ===================================== */}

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
                await dispatch(
                  loginAction(pendingLoginData) as any
                );
              }
            },
          }}
        />

        {/* =====================================
            WRONG ROLE ALERT
        ===================================== */}

        <CustomAlert
          visible={wrongRoleAlert}
          onClose={() => setWrongRoleAlert(false)}
          image={IMAGES.illustrations.error}
          title="Wrong Account"
          description={wrongRoleMessage}
          primaryButton={{
            text: 'Go Back',
            onPress: () =>
              setWrongRoleAlert(false),
          }}
        />

        {/* =====================================
            ERROR ALERT
        ===================================== */}

        <CustomAlert
          visible={errorAlert}
          onClose={() => setErrorAlert(false)}
          image={IMAGES.illustrations.error}
          title="Login Failed"
          description={errorMessage}
          primaryButton={{
            text: 'Try Again',
            variant: 'danger',
            onPress: () =>
              setErrorAlert(false),
          }}
        />

      </View>
    </ScreenWrapper>
  );
};

// ==========================================
// STYLES
// ==========================================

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
    flex: 1,
    paddingHorizontal: horizontalScale(24),
    paddingTop: verticalScale(90),
    backgroundColor: COLORS.white,
  },

  title: {
    fontSize: textScale(34),
    fontWeight: '800',
    color: COLORS.brandSecondaryBlue,
    textAlign: 'center',
    marginBottom: verticalScale(14),
  },

  subtitle: {
    textAlign: 'center',
    fontSize: textScale(14),
    color: COLORS.textMedium,
    lineHeight: verticalScale(24),
    marginBottom: verticalScale(30),
  },

  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: verticalScale(24),
  },

  socialButton: {
    width: '47%',
    height: verticalScale(54),
    backgroundColor: '#F5F7FC',
    borderRadius: radiusScale(14),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  socialText: {
    marginLeft: horizontalScale(10),
    fontSize: textScale(15),
    color: COLORS.textMedium,
    fontWeight: '600',
  },

  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(24),
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },

  orText: {
    marginHorizontal: horizontalScale(12),
    fontSize: textScale(15),
    color: COLORS.black,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radiusScale(14),
    backgroundColor: '#F5F7FC',
    paddingHorizontal: horizontalScale(16),
    marginBottom: verticalScale(18),
  },

  passwordWrapper: {
    borderWidth: 1,
    borderColor: COLORS.primary,
  },

  input: {
    flex: 1,
    paddingVertical: verticalScale(18),
    fontSize: textScale(15),
    color: COLORS.black,
  },

  passwordInput: {
    paddingRight: horizontalScale(10),
  },

  eyeButton: {
    paddingLeft: horizontalScale(8),
  },

  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  otpText: {
    fontSize: textScale(13),
    color: COLORS.primary,
  },

  forgotText: {
    fontSize: textScale(13),
    color: COLORS.textMedium,
  },

  buttonSpacer: {
    flex: 1,
  },

  loginBtn: {
    backgroundColor: COLORS.brandSecondaryBlue,
    borderRadius: radiusScale(14),
    paddingVertical: verticalScale(18),
    alignItems: 'center',
    elevation: 6,
  },

  loginBtnDisabled: {
    opacity: 0.6,
  },

  loginBtnText: {
    color: COLORS.white,
    fontSize: textScale(16),
    fontWeight: '700',
  },

  registerRow: {
    alignItems: 'center',
    marginTop: verticalScale(20),
    marginBottom: verticalScale(20),
  },

  registerText: {
    fontSize: textScale(14),
    color: COLORS.black,
  },

  registerLink: {
    color: COLORS.brandSecondaryBlue,
    fontWeight: '700',
  },

});

export default LoginScreen;
