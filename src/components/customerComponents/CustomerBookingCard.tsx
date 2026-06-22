import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';

import COLORS from '../../constants/COLORS';
import {
  horizontalScale,
  verticalScale,
  textScale,
} from '../../utils/scale';

const CustomerBookingCard: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <View style={styles.iconContainer}>
          <Ionicons
            name="snow-outline"
            size={30}
            color={COLORS.primary}
          />
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>
            AC Servicing
          </Text>

          <Text style={styles.subTitle}>
            Scheduled for Today, 2:00 PM
          </Text>

          <Text style={styles.tech}>
            Technician: Ramesh K.
          </Text>
        </View>

        <View style={styles.status}>
          <Text style={styles.statusText}>
            IN PROGRESS
          </Text>
        </View>
      </View>

      <View style={styles.bottom}>
        <Text style={styles.bookingId}>
          Booking ID: MM-92831
        </Text>

        <TouchableOpacity>
          <Text style={styles.track}>
            Track
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CustomerBookingCard;

const styles = StyleSheet.create({
  container: {
    marginTop: verticalScale(15),
    backgroundColor: COLORS.white,
    borderRadius: horizontalScale(20),
    overflow: 'hidden',
    borderTopWidth: 4,
    borderTopColor: '#FF7900',
  },

  top: {
    flexDirection: 'row',
    padding: horizontalScale(16),
  },

  iconContainer: {
    width: horizontalScale(70),
    height: horizontalScale(70),
    borderRadius: horizontalScale(15),
    backgroundColor: '#EEF5FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  content: {
    flex: 1,
    marginLeft: horizontalScale(15),
  },

  title: {
    fontSize: textScale(20),
    fontWeight: '700',
    color: COLORS.black,
  },

  subTitle: {
    marginTop: verticalScale(4),
    color: COLORS.gray,
  },

  tech: {
    marginTop: verticalScale(8),
    color: COLORS.primary,
    fontWeight: '600',
  },

  status: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF4EA',
    paddingHorizontal: horizontalScale(10),
    paddingVertical: verticalScale(5),
    borderRadius: horizontalScale(12),
  },

  statusText: {
    color: '#FF7900',
    fontSize: textScale(11),
    fontWeight: '700',
  },

  bottom: {
    backgroundColor: '#F3F6FB',
    paddingHorizontal: horizontalScale(20),
    paddingVertical: verticalScale(14),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  bookingId: {
    color: COLORS.black,
  },

  track: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});