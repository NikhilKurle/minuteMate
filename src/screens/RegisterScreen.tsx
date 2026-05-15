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
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.inner}
          keyboardShouldPersistTaps="handled"
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.back}
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Create account</Text>
          <Text style={styles.subtitle}>as {role}</Text>

          {[
            {
              label: 'Full name *',
              value: name,
              set: setName,
              placeholder: 'Your full name',
              keyboard: 'default',
              secure: false,
            },
            {
              label: 'Phone number *',
              value: phone,
              set: setPhone,
              placeholder: '10-digit number',
              keyboard: 'phone-pad',
              secure: false,
            },
            {
              label: 'Email (optional)',
              value: email,
              set: setEmail,
              placeholder: 'your@email.com',
              keyboard: 'email-address',
              secure: false,
            },
            {
              label: 'Password *',
              value: password,
              set: setPassword,
              placeholder: 'Min 6 characters',
              keyboard: 'default',
              secure: true,
            },
            {
              label: 'Confirm password *',
              value: confirm,
              set: setConfirm,
              placeholder: 'Re-enter password',
              keyboard: 'default',
              secure: true,
            },
          ].map(field => (
            <View key={field.label}>
              <Text style={styles.label}>{field.label}</Text>
              <TextInput
                style={styles.input}
                placeholder={field.placeholder}
                placeholderTextColor="#B4B2A9"
                keyboardType={field.keyboard as any}
                secureTextEntry={field.secure}
                value={field.value}
                onChangeText={field.set}
                autoCapitalize="none"
              />
            </View>
          ))}

          <TouchableOpacity
            style={[styles.btn, loading && styles.btnDisabled]}
            onPress={handleRegister}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.btnText}>Create account</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Login', {
                role: role as 'Customer' | 'Provider',
              })
            }
            style={styles.switchLink}
          >
            <Text style={styles.switchText}>
              Already have an account?{' '}
              <Text style={styles.switchBold}>Login</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  inner: { paddingHorizontal: 24, paddingBottom: 40 },
  back: { paddingTop: 20, paddingBottom: 8 },
  backText: { fontSize: 15, color: '#185FA5' },
  title: { fontSize: 28, fontWeight: '700', color: '#1a1a1a', marginTop: 16 },
  subtitle: { fontSize: 15, color: '#888780', marginBottom: 24 },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: '#444441',
    marginBottom: 4,
    marginTop: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D3D1C7',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 15,
    color: '#1a1a1a',
    backgroundColor: '#F9F9F7',
  },
  btn: {
    backgroundColor: '#185FA5',
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 28,
  },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  switchLink: { alignItems: 'center', marginTop: 20 },
  switchText: { fontSize: 14, color: '#888780' },
  switchBold: { color: '#185FA5', fontWeight: '600' },
});

export default RegisterScreen;
