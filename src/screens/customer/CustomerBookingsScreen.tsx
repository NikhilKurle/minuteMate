import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import COLORS from '../../constants/COLORS';
import { textScale } from '../../utils/scale';

const CustomerBookingsScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>My Bookings</Text>
      <Text style={styles.sub}>Phase 2 — Coming Soon</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.white },
  text:      { fontSize: textScale(22), fontWeight: '700', color: COLORS.black },
  sub:       { fontSize: textScale(14), color: COLORS.gray, marginTop: 8 },
});

export default CustomerBookingsScreen;