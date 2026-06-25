import React, { useState } from 'react';
import { AuthStackParamList } from '../types/navigation';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Text,
  View,
  TextInput,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import ApiService, { RoleKeyMap } from '../api/apiService';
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

type Props = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Register'>;
  route: RouteProp<AuthStackParamList, 'Register'>;
};

const RegisterScreen: React.FC<Props> = ({ navigation, route }) => {
  const role = route?.params?.role ?? 'Customer';

  // State variables for form inputs and loading state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmedPassword, setShowConfirmedPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // State variable for form validation errors
  const [errors, setErrors] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    confirm: '',
  });

  // State variable to track if fields have been touched for validation feedback
  const [touched, setTouched] = useState({
    name: false,
    phone: false,
    email: false,
    password: false,
    confirm: false,
  });

  // Validation functions for form inputs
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

  const handleRegister = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      await ApiService.auth.register({
        name,
        phone,
        email: email || undefined,
        password,
        role: role as 'Customer' | 'Provider',
        roleKey: RoleKeyMap[role as 'Customer' | 'Provider'],
      });
      Alert.alert(
        'Account created!',
        'You can now login with your phone and password.',
        [
          {
            text: 'Login now',
            onPress: () =>
              navigation.navigate('Login', {
                role: role as 'Customer' | 'Provider',
              }),
          },
        ],
      );
    } catch (error: any) {
      const msg = error.response?.data || 'Registration failed.';
      Alert.alert(
        'Registration failed',
        typeof msg === 'string' ? msg : 'Something went wrong.',
      );
    } finally {
      setLoading(false);
    }
  };

  // Determine if the form is valid for enabling the register button
  const isFormValid =
    validateName(name).isValid &&
    validatePhone(phone).isValid &&
    validateEmail(email).isValid &&
    validatePassword(password).isValid &&
    validateConfirmPassword(password, confirm).isValid;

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
