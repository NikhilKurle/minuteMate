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
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

type Props = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Login'>;
  route: RouteProp<AuthStackParamList, 'Login'>;
};

const LoginScreen: React.FC<Props> = ({ navigation, route }) => {
  const { role } = route.params;
  const dispatch = useAppDispatch();

  const [phone,        setPhone]        = useState('');
  const [password,     setPassword]     = useState('');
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

      <View style={styles.orRow}>
        <View style={styles.line} />
        <Text style={styles.orText}>Or</Text>
        <View style={styles.line} />
      </View>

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
              await dispatch(
                loginAction(
                  pendingLoginData,
                ) as any,
              );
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
          onPress: () =>
            setWrongRoleAlert(false),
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
          onPress: () =>
            setErrorAlert(false),
        }}
      />
    </View>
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