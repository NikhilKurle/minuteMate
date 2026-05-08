import React from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, SafeAreaView
} from 'react-native';
import { useAppDispatch } from '../store/hooks';
import { logoutAction } from '../store/authActions';

const HomeScreen: React.FC = () => {
  const dispatch = useAppDispatch();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>

        <Text style={styles.emoji}>🎉</Text>
        <Text style={styles.title}>You're logged in!</Text>
        <Text style={styles.subtitle}>Welcome to MinuteMate</Text>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => dispatch(logoutAction() as any)}
        >
          <Text style={styles.btnText}>Logout</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  inner:     {
    flex: 1, alignItems: 'center',
    justifyContent: 'center', paddingHorizontal: 24
  },
  emoji:    { fontSize: 64, marginBottom: 16 },
  title:    { fontSize: 28, fontWeight: '700', color: '#1a1a1a', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#888780', marginBottom: 48 },
  btn:      {
    backgroundColor: '#185FA5', borderRadius: 14,
    paddingVertical: 15, paddingHorizontal: 48,
    alignItems: 'center',
  },
  btnText:  { color: '#fff', fontSize: 16, fontWeight: '600' },
});

export default HomeScreen;