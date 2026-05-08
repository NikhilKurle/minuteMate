// src/screens/LoginScreen.tsx

import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, SafeAreaView, Alert, ActivityIndicator,
  KeyboardAvoidingView, Platform
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AuthStackParamList } from '../types/navigation';
import ApiService, { RoleMap, UserRole } from '../api/apiService';
import { useAppDispatch } from '../store/hooks';
import { loginAction } from '../store/authActions';
import API_URLS, { BASE_URL } from '../constants/API_URLS';

type Props = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Login'>;
  route:      RouteProp<AuthStackParamList, 'Login'>;
};

const LoginScreen: React.FC<Props> = ({ navigation, route }) => {
  const { role } = route.params;
  const dispatch  = useAppDispatch();

  // const [phone,    setPhone]    = useState('');

  //Temporary hardcoded phone for testing purposes. Remove before production.
  const [phone,    setPhone]    = useState('9503348237');
  // const [password, setPassword] = useState('');

  //Temporary hardcoded password for testing purposes. Remove before production.
  const [password, setPassword] = useState('123456');
  const [loading,  setLoading]  = useState(false);

  const fullUrl = BASE_URL + API_URLS.auth.login;

  const handleLogin = async () => {
    if (!phone || !password) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      const data = await ApiService.auth.login({ phone, password });

      // ✅ Convert roleKey (1/2/3) → string ("Admin"/"Customer"/"Provider")
      const returnedRole: UserRole | undefined = RoleMap[data.roleKey];

      if (!returnedRole) {
        Alert.alert('Login failed', 'Unknown role returned from server.');
        return;
      }

      if (returnedRole !== role) {
        Alert.alert(
          'Wrong account',
          `This account is a ${returnedRole}, not a ${role}.`
        );
        return;
      }

      // ✅ Success alert — navigates after user taps Continue
      Alert.alert(
        'Login Successful! 🎉',
        `Welcome back! Logged in as ${returnedRole}.`,
        [
          {
            text: 'Continue',
            onPress: async () => {
              await dispatch(loginAction({
                token:  data.token,
                userId: data.userId,
                role:   returnedRole,
              }) as any);
            },
          },
        ]
      );

    } catch (error: any) {
      console.log('STATUS:',  error.response?.status);
      console.log('DATA:',    JSON.stringify(error.response?.data));
      console.log('MESSAGE:', error.message);
      console.log('Hitting URL:', fullUrl);

      const msg = error.response?.data || 'Login failed. Check your credentials.';
      Alert.alert('Login failed', typeof msg === 'string' ? msg : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.inner}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>as {role}</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Phone number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your phone"
            placeholderTextColor="#B4B2A9"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#B4B2A9"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            style={[styles.btn, loading && styles.btnDisabled]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading
              ? <ActivityIndicator color="#fff" />
              : <Text style={styles.btnText}>Login</Text>
            }
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('Register', { role })}
            style={styles.switchLink}
          >
            <Text style={styles.switchText}>
              Don't have an account? <Text style={styles.switchBold}>Register</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#fff' },
  inner:       { flex: 1, paddingHorizontal: 24 },
  back:        { paddingTop: 20, paddingBottom: 8 },
  backText:    { fontSize: 15, color: '#185FA5' },
  title:       { fontSize: 28, fontWeight: '700', color: '#1a1a1a', marginTop: 16 },
  subtitle:    { fontSize: 15, color: '#888780', marginBottom: 32 },
  form:        { gap: 6 },
  label:       { fontSize: 13, fontWeight: '500', color: '#444441', marginBottom: 4, marginTop: 10 },
  input:       {
    borderWidth: 1, borderColor: '#D3D1C7', borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 13,
    fontSize: 15, color: '#1a1a1a', backgroundColor: '#F9F9F7',
  },
  btn:         {
    backgroundColor: '#185FA5', borderRadius: 14,
    paddingVertical: 15, alignItems: 'center', marginTop: 24,
  },
  btnDisabled: { opacity: 0.6 },
  btnText:     { color: '#fff', fontSize: 16, fontWeight: '600' },
  switchLink:  { alignItems: 'center', marginTop: 20 },
  switchText:  { fontSize: 14, color: '#888780' },
  switchBold:  { color: '#185FA5', fontWeight: '600' },
});

export default LoginScreen;