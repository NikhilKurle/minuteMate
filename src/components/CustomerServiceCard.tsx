import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';

import { verticalScale, textScale, horizontalScale } from '../utils/scale';
import COLORS from '../constants/COLORS';
import { IService } from '../types/customerHome';
import Ionicons from 'react-native-vector-icons/Ionicons';
interface Props {
  service: IService;
  onPress?: (service: IService) => void;
}

const CustomerServiceCard: React.FC<Props> = ({ service, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.container}
      onPress={() => onPress?.(service)}
    >
      <View style={styles.iconContainer}>
        <Ionicons name={service.icon as any} size={25} color={COLORS.primary} />
      </View>

      <Text numberOfLines={2} style={styles.title}>
        {service.title}
      </Text>
    </TouchableOpacity>
  );
};

export default CustomerServiceCard;

const styles = StyleSheet.create({
  container: {
    width: '31%',
    backgroundColor: COLORS.offwhite,
    borderRadius: horizontalScale(16),
    alignItems: 'center',
    paddingVertical: verticalScale(20),
    marginBottom: verticalScale(12),

    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  iconContainer: {
    width: horizontalScale(36),
    height: horizontalScale(36),

    borderRadius: horizontalScale(16),

    backgroundColor: '#EEF5FF',

    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    marginTop: verticalScale(8),

    textAlign: 'center',

    fontSize: textScale(11),
    fontWeight: '600',

    color: COLORS.black,
  },

  fromText: {
    marginTop: verticalScale(4),

    fontSize: textScale(9),

    color: COLORS.gray,
  },

  priceText: {
    marginTop: verticalScale(2),

    fontSize: textScale(12),
    fontWeight: '700',

    color: COLORS.primary,
  },
});
