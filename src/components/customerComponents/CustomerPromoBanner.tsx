import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

import {
  horizontalScale,
  verticalScale,
  textScale,
} from '../../utils/scale';

import COLORS from '../../constants/COLORS';

const CustomerPromoBanner: React.FC = () => {
  return (
    <TouchableOpacity style={styles.container}>
      <Text style={styles.text}>
        Promo Banner
      </Text>
    </TouchableOpacity>
  );
};

export default CustomerPromoBanner;

const styles = StyleSheet.create({
  container: {
    height: verticalScale(150),
    borderRadius: horizontalScale(25),

    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: '#5D8FE8',
  },

  text: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: textScale(18),
  },
});