
import React from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
} from 'react-native';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import {
  verticalScale,
  textScale,
  horizontalScale,
} from '../utils/scale';

import COLORS from '../constants/COLORS';
import { ServiceCategory } from '../types/Response_Types/responses';

// ==========================================
// PROPS
// ==========================================

interface Props {
  service: ServiceCategory;
  onPress?: (service: ServiceCategory) => void;
}

// ==========================================
// SERVICE ICON MAPPING
// ==========================================

const SERVICE_ICON_MAP: Record<string, string> = {
  broom: 'broom',
  baby: 'baby-face-outline',
  heart: 'heart-pulse',
  bolt: 'flash',
  droplet: 'water',
  fan: 'fan',
  sofa: 'sofa',
  hammer: 'hammer',
  'paint-roller': 'format-paint',
  sparkles: 'creation',
  bug: 'bug',
  tool: 'tools',
};

// ==========================================
// CUSTOMER SERVICE CARD
// ==========================================

const CustomerServiceCard: React.FC<Props> = ({
  service,
  onPress,
}) => {
  const iconSlug = service.iconSlug?.trim().toLowerCase();

  const iconName =
    SERVICE_ICON_MAP[iconSlug] || 'apps';

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.container}
      onPress={() => onPress?.(service)}
    >
      {/* SERVICE ICON */}

      <View style={styles.iconContainer}>
        <MaterialCommunityIcons
          name={iconName}
          size={25}
          color={COLORS.primary}
        />
      </View>

      {/* SERVICE NAME */}

      <Text
        numberOfLines={2}
        ellipsizeMode="tail"
        style={styles.title}
      >
        {service.name}
      </Text>
    </TouchableOpacity>
  );
};

export default CustomerServiceCard;

// ==========================================
// STYLES
// ==========================================

const styles = StyleSheet.create({

  container: {
    width: '31%',
    minHeight: verticalScale(100),

    backgroundColor: COLORS.offwhite,

    borderRadius: horizontalScale(16),

    alignItems: 'center',
    justifyContent: 'center',

    paddingVertical: verticalScale(16),
    paddingHorizontal: horizontalScale(5),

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

});
