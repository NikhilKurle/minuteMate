import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  TouchableOpacity,
  Text,
  View,
  TextInput,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { AuthStackParamList } from '../types/navigation';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useRegisterMutation } from '../api/apiService';

import { RoleKeyMap } from '../constants/ROLE';
import { UserRole } from '../types/Requests_Types/requests';

import ScreenWrapper from '../components/ScreenWrapper';
import COLORS from '../constants/COLORS';

import {
  horizontalScale,
  verticalScale,
  textScale,
  radiusScale,
} from '../utils/scale';

import STRINGS from '../constants/STRINGS';

import {
  validateConfirmPassword,
  validateEmail,
  validateName,
  validatePassword,
  validatePhone,
} from '../utils/validators';

import Ionicons from 'react-native-vector-icons/Ionicons';

// ==========================================
// SCREEN PROPS
// ==========================================

type Props = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Register'>;
  route: RouteProp<AuthStackParamList, 'Register'>;
};

// ==========================================
// REGISTER SCREEN
// ==========================================

const RegisterScreen: React.FC<Props> = ({ navigation, route }) => {
  const role = route?.params?.role ?? 'Customer';

  // ==========================================
  // RTK QUERY
  // ==========================================

  const [register, { isLoading: loading }] = useRegisterMutation();

  // ==========================================
  // FORM STATES
  // ==========================================

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmedPassword, setShowConfirmedPassword] = useState(false);

  // ==========================================
  // VALIDATION ERROR STATES
  // ==========================================

  const [errors, setErrors] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    confirm: '',
  });

  // ==========================================
  // TOUCHED STATES
  // ==========================================

  const [touched, setTouched] = useState({
    name: false,
    phone: false,
    email: false,
    password: false,
    confirm: false,
  });

  // ==========================================
  // API ERROR HANDLER
  // ==========================================

  const getErrorMessage = (error: unknown): string => {
    if (typeof error === 'object' && error !== null && 'data' in error) {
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

    return 'Registration failed. Please try again.';
  };

  // ==========================================
  // FORM VALIDATION
  // ==========================================

  const validateForm = () => {
    const nameResult = validateName(name);
    const phoneResult = validatePhone(phone);
    const emailResult = validateEmail(email);
    const passwordResult = validatePassword(password);
    const confirmResult = validateConfirmPassword(password, confirm);

    setTouched({
      name: true,
      phone: true,
      email: true,
      password: true,
      confirm: true,
    });

    setErrors({
      name: nameResult.message,
      phone: phoneResult.message,
      email: emailResult.message,
      password: passwordResult.message,
      confirm: confirmResult.message,
    });

    return (
      nameResult.isValid &&
      phoneResult.isValid &&
      emailResult.isValid &&
      passwordResult.isValid &&
      confirmResult.isValid
    );
  };

  // ==========================================
  // NAME HANDLERS
  // ==========================================

  const handleNameChange = (text: string) => {
    setName(text);

    if (touched.name) {
      const result = validateName(text);

      setErrors(prev => ({
        ...prev,
        name: result.message,
      }));
    }
  };

  const handleNameBlur = () => {
    setTouched(prev => ({
      ...prev,
      name: true,
    }));

    const result = validateName(name);

    setErrors(prev => ({
      ...prev,
      name: result.message,
    }));
  };

  // ==========================================
  // PHONE HANDLERS
  // ==========================================

  const handlePhoneChange = (text: string) => {
    const numbersOnly = text.replace(/[^0-9]/g, '');

    setPhone(numbersOnly);

    if (touched.phone) {
      const result = validatePhone(numbersOnly);

      setErrors(prev => ({
        ...prev,
        phone: result.message,
      }));
    }
  };

  const handlePhoneBlur = () => {
    setTouched(prev => ({
      ...prev,
      phone: true,
    }));

    const result = validatePhone(phone);

    setErrors(prev => ({
      ...prev,
      phone: result.message,
    }));
  };

  // ==========================================
  // EMAIL HANDLERS
  // ==========================================

  const handleEmailChange = (text: string) => {
    setEmail(text);

    if (touched.email) {
      const result = validateEmail(text);

      setErrors(prev => ({
        ...prev,
        email: result.message,
      }));
    }
  };

  const handleEmailBlur = () => {
    setTouched(prev => ({
      ...prev,
      email: true,
    }));

    const result = validateEmail(email);

    setErrors(prev => ({
      ...prev,
      email: result.message,
    }));
  };

  // ==========================================
  // PASSWORD HANDLERS
  // ==========================================

  const handlePasswordChange = (text: string) => {
    setPassword(text);

    setErrors(prev => ({
      ...prev,
      password: touched.password
        ? validatePassword(text).message
        : prev.password,

      confirm: touched.confirm
        ? validateConfirmPassword(text, confirm).message
        : prev.confirm,
    }));
  };

  const handlePasswordBlur = () => {
    setTouched(prev => ({
      ...prev,
      password: true,
    }));

    const passwordResult = validatePassword(password);

    setErrors(prev => ({
      ...prev,
      password: passwordResult.message,
    }));

    if (touched.confirm) {
      const confirmResult = validateConfirmPassword(password, confirm);

      setErrors(prev => ({
        ...prev,
        confirm: confirmResult.message,
      }));
    }
  };

  // ==========================================
  // CONFIRM PASSWORD HANDLERS
  // ==========================================

  const handleConfirmChange = (text: string) => {
    setConfirm(text);

    if (touched.confirm) {
      const result = validateConfirmPassword(password, text);

      setErrors(prev => ({
        ...prev,
        confirm: result.message,
      }));
    }
  };

  const handleConfirmBlur = () => {
    setTouched(prev => ({
      ...prev,
      confirm: true,
    }));

    const result = validateConfirmPassword(password, confirm);

    setErrors(prev => ({
      ...prev,
      confirm: result.message,
    }));
  };

  // ==========================================
  // REGISTER HANDLER
  // ==========================================

  const handleRegister = async () => {
    if (!validateForm()) {
      return;
    }

    const selectedRole = role as UserRole;
    const roleKey = RoleKeyMap[selectedRole];

    if (selectedRole !== 'Customer' && selectedRole !== 'Provider') {
      Alert.alert('Registration failed', 'Invalid registration role.');
      return;
    }

    if (!roleKey) {
      Alert.alert('Registration failed', 'Invalid role selected.');
      return;
    }

    try {
      // RTK Query Registration API
      await register({
        name,
        phone,
        email: email || undefined,
        password,
        role: selectedRole,
        roleKey,
      }).unwrap();

      Alert.alert(
        'Account created!',
        'You can now login with your phone and password.',
        [
          {
            text: 'Login now',
            onPress: () =>
              navigation.navigate('Login', {
                role: selectedRole,
              }),
          },
        ],
      );
    } catch (error: unknown) {
      Alert.alert('Registration failed', getErrorMessage(error));
    }
  };

  // ==========================================
  // FORM VALIDITY
  // ==========================================

  const isFormValid =
    validateName(name).isValid &&
    validatePhone(phone).isValid &&
    validateEmail(email).isValid &&
    validatePassword(password).isValid &&
    validateConfirmPassword(password, confirm).isValid;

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
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.title}>Create Account</Text>

          <Text style={styles.subtitle}>
            Join MinuteMate and connect with trusted{'\n'}
            nearby service providers.
          </Text>

          {/* NAME INPUT */}

          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder={STRINGS.auth.namePlaceholder}
              placeholderTextColor={COLORS.textMedium}
              value={name}
              onChangeText={handleNameChange}
              onBlur={handleNameBlur}
              maxLength={50}
            />
          </View>

          {touched.name && errors.name ? (
            <Text style={styles.errorText}>{errors.name}</Text>
          ) : null}

          {/* PHONE INPUT */}

          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder={STRINGS.auth.phonePlaceholder}
              placeholderTextColor={COLORS.textMedium}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={handlePhoneChange}
              onBlur={handlePhoneBlur}
              maxLength={10}
              textContentType="telephoneNumber"
            />
          </View>

          {touched.phone && errors.phone ? (
            <Text style={styles.errorText}>{errors.phone}</Text>
          ) : null}

          {/* EMAIL INPUT */}

          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder={STRINGS.auth.emailPlaceholder}
              placeholderTextColor={COLORS.textMedium}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={handleEmailChange}
              onBlur={handleEmailBlur}
            />
          </View>

          {touched.email && errors.email ? (
            <Text style={styles.errorText}>{errors.email}</Text>
          ) : null}

          {/* PASSWORD INPUT */}

          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder={STRINGS.auth.passwordPlaceholder}
              placeholderTextColor={COLORS.textMedium}
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={handlePasswordChange}
              onBlur={handlePasswordBlur}
              maxLength={12}
            />

            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowPassword(prev => !prev)}
            >
              <Ionicons
                name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                size={22}
                color={COLORS.textMedium}
              />
            </TouchableOpacity>
          </View>

          {touched.password && errors.password ? (
            <Text style={styles.errorText}>{errors.password}</Text>
          ) : null}

          {/* CONFIRM PASSWORD INPUT */}

          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder={STRINGS.auth.confirmPlaceholder}
              placeholderTextColor={COLORS.textMedium}
              secureTextEntry={!showConfirmedPassword}
              value={confirm}
              onChangeText={handleConfirmChange}
              onBlur={handleConfirmBlur}
              maxLength={12}
            />

            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowConfirmedPassword(prev => !prev)}
            >
              <Ionicons
                name={showConfirmedPassword ? 'eye-outline' : 'eye-off-outline'}
                size={22}
                color={COLORS.textMedium}
              />
            </TouchableOpacity>
          </View>

          {touched.confirm && errors.confirm ? (
            <Text style={styles.errorText}>{errors.confirm}</Text>
          ) : null}

          <View style={styles.buttonSpacer} />

          {/* REGISTER BUTTON */}

          <TouchableOpacity
            style={[
              styles.registerBtn,
              (loading || !isFormValid) && styles.registerBtnDisabled,
            ]}
            onPress={handleRegister}
            disabled={loading || !isFormValid}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={styles.registerBtnText}>Create Account</Text>
            )}
          </TouchableOpacity>

          {/* LOGIN NAVIGATION */}

          <TouchableOpacity
            style={styles.loginRow}
            onPress={() =>
              navigation.navigate('Login', {
                role: role as 'Customer' | 'Provider',
              })
            }
          >
            <Text style={styles.loginText}>
              Already have an account?{' '}
              <Text style={styles.loginLink}>Sign In</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

// ==========================================
// STYLES
// ==========================================

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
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

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radiusScale(14),
    backgroundColor: '#F5F7FC',
    paddingHorizontal: horizontalScale(16),
    marginBottom: verticalScale(18),
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },

  input: {
    flex: 1,
    paddingVertical: verticalScale(18),
    fontSize: textScale(15),
    color: COLORS.black,
  },

  registerBtn: {
    backgroundColor: COLORS.brandSecondaryBlue,
    borderRadius: radiusScale(14),
    paddingVertical: verticalScale(18),
    alignItems: 'center',
    elevation: 6,
    marginTop: verticalScale(10),
  },

  registerBtnDisabled: {
    opacity: 0.6,
  },

  registerBtnText: {
    color: COLORS.white,
    fontSize: textScale(16),
    fontWeight: '700',
  },

  loginRow: {
    alignItems: 'center',
    marginTop: verticalScale(20),
    marginBottom: verticalScale(20),
  },

  loginText: {
    fontSize: textScale(14),
    color: COLORS.black,
  },

  loginLink: {
    color: COLORS.brandSecondaryBlue,
    fontWeight: '700',
  },

  buttonSpacer: {
    flex: 1,
  },

  errorText: {
    color: COLORS.errorText,
    fontSize: textScale(12),
    marginTop: verticalScale(-12),
    marginBottom: verticalScale(12),
    marginLeft: horizontalScale(8),
  },

  eyeButton: {
    paddingLeft: horizontalScale(8),
  },
});

export default RegisterScreen;
