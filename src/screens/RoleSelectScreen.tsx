import React from 'react';
import {
  SafeAreaView, View, Text, TouchableOpacity, StyleSheet
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types/navigation';

type Props = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'RoleSelect'>;
};

const RoleSelectScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Welcome to MinuteMate</Text>
        <Text style={styles.subtitle}>Continue as</Text>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('Login', { role: 'Customer' })}
          activeOpacity={0.85}
        >
          <Text style={styles.btnText}>Customer</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.btnOutline]}
          onPress={() => navigation.navigate('Login', { role: 'Provider' })}
          activeOpacity={0.85}
        >
          <Text style={[styles.btnText, styles.btnOutlineText]}>Service Provider</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container:      { flex: 1, backgroundColor: '#fff' },
  inner:          { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
  title:          { fontSize: 28, fontWeight: '700', color: '#1a1a1a', textAlign: 'center', marginBottom: 8 },
  subtitle:       { fontSize: 16, color: '#888780', textAlign: 'center', marginBottom: 40 },
  btn:            {
    backgroundColor: '#185FA5', borderRadius: 14,
    paddingVertical: 15, alignItems: 'center', marginBottom: 16,
  },
  btnOutline:     { backgroundColor: '#fff', borderWidth: 2, borderColor: '#185FA5' },
  btnText:        { color: '#fff', fontSize: 16, fontWeight: '600' },
  btnOutlineText: { color: '#185FA5' },
});

export default RoleSelectScreen;