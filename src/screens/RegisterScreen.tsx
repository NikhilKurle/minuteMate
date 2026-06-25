import React, { useState } from 'react';
import { AuthStackParamList } from '../types/navigation';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  Alert,
  SafeAreaView,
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
import { horizontalScale, verticalScale, textScale, radiusScale } from '../utils/scale';
import STRINGS from '../constants/STRINGS';

type Props = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Register'>;
  route: RouteProp<AuthStackParamList, 'Register'>;
};

const RegisterScreen: React.FC<Props> = ({ navigation, route }) => {
  const role = route?.params?.role ?? 'Customer'; // ✅ safe access

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !phone || !password || !confirm) {
      Alert.alert('Error', 'Please fill in all required fields.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters.');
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
            onChangeText={setName}
            maxLength={50}
          />
        </View>

        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder={STRINGS.auth.phonePlaceholder}
            placeholderTextColor={COLORS.textMedium}
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            maxLength={10}
          />
        </View>

        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder={STRINGS.auth.emailPlaceholder}
            placeholderTextColor={COLORS.textMedium}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder={STRINGS.auth.passwordPlaceholder}
            placeholderTextColor={COLORS.textMedium}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            maxLength={10}
          />
        </View>

        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder={STRINGS.auth.confirmPlaceholder}
            placeholderTextColor={COLORS.textMedium}
            secureTextEntry
            value={confirm}
            onChangeText={setConfirm}
            maxLength={10}
          />
        </View>

        <View style={styles.buttonSpacer} />

<TouchableOpacity
  style={[
    styles.registerBtn,
    loading && styles.registerBtnDisabled,
  ]}
  onPress={handleRegister}
  disabled={loading}
  activeOpacity={0.85}
>
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.registerBtnText}>
              Create Account
            </Text>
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
            <Text style={styles.loginLink}>
              Sign In
            </Text>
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
});

export default RegisterScreen;
