import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import COLORS from '../../constants/COLORS';
import { textScale } from '../../utils/scale';
import { useAppDispatch } from '../../store/hooks';
import { logoutAction } from '../../store/authActions';

const ProviderProfileScreen: React.FC = () => {

  const dispatch = useAppDispatch();



    const handleLogout = () => {
      Alert.alert(
        'Logout',
        'Are you sure you want to logout?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Logout',
            style: 'destructive',
            onPress: () => dispatch(logoutAction() as any),
          },
        ]
      );
    };
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Provider Profile</Text>
      <Text style={styles.sub}>Phase 4 — Coming Soon</Text>

       <TouchableOpacity
              style={styles.logoutButton}
              onPress={handleLogout}
              activeOpacity={0.8}
            >
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.white },
  text:      { fontSize: textScale(22), fontWeight: '700', color: COLORS.black },
  sub:       { fontSize: textScale(14), color: COLORS.gray, marginTop: 8 },
  logoutButton: {
    marginTop: 40,
    backgroundColor: '#185FA5',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
  },
  logoutText: {
    color: COLORS.white,
    fontSize: textScale(16),
    fontWeight: '600',
  },

});

export default ProviderProfileScreen;