import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  ImageBackground,
} from 'react-native';

import COLORS from '../../constants/COLORS';
import { horizontalScale, verticalScale, textScale } from '../../utils/scale';
import IMAGES from '../../constants/IMAGES';
import CustomerLocationBar from './CustomerLocationBar';

// ============================================================================
// HERO MESSAGES
// ----------------------------------------------------------------------------
// CURRENT:
// These messages are hardcoded locally.
//
// FUTURE:
// Replace DEFAULT_MESSAGES with API data.
//
// Example API Response:
//
// {
//   "messages": [
//      "Need a helping hand today?",
//      "Your maid is on leave?",
//      "Need someone for baby care?",
//      "Looking after your parents?",
//      "Got a plumbing issue?",
//      "Need an electrician?"
//   ]
// }
//
// Then simply replace:
//
// const messages = DEFAULT_MESSAGES;
//
// with:
//
// const messages = homeData?.messages || DEFAULT_MESSAGES;
//
// ============================================================================

const DEFAULT_MESSAGES = [
  'Welcome to MinuteMate 👋',
  'Need a helping hand today?',
  'Your maid is on leave?',
  'Need someone for baby care?',
  'Looking after your parents?',
  'Got a plumbing issue?',
  'Need an electrician?',
  'Relax. MinuteMate has you covered.',
];

const CustomerHomeHeader: React.FC = () => {
  // ==========================================================================
  // MESSAGE SOURCE
  // --------------------------------------------------------------------------
  // Currently using hardcoded messages.
  // Later replace with API response.
  // ==========================================================================
  const messages = DEFAULT_MESSAGES;

  const [currentIndex, setCurrentIndex] = useState(0);

  const translateY = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      // Animate current message out
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -50,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start(() => {
        // Move to next message
        setCurrentIndex(prev => (prev === messages.length - 1 ? 0 : prev + 1));

        // Prepare next message below
        translateY.setValue(50);
        opacity.setValue(0);

        // Animate next message in
        Animated.parallel([
          Animated.timing(translateY, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
        ]).start();
      });
    }, 3500); // Change message every 3.5 seconds

    return () => clearInterval(interval);
  }, [messages.length, opacity, translateY]);

  return (
    // =========================================================
    // BACKGROUND IMAGE
    // ---------------------------------------------------------
    // CURRENT: Using a local asset from IMAGES constants.
    // source={IMAGES.headerimgs.headerBg}
    //
    // FUTURE: Replace with Backend / API URL like this:
    // source={{ uri: homeData?.headerBgUrl }}
    //
    // Full Example:
    // source={
    //   homeData?.headerBgUrl
    //     ? { uri: homeData.headerBgUrl }   // ← From Backend
    //     : IMAGES.headerimgs.headerBg      // ← Fallback to Local
    // }
    // =========================================================
    <View style={styles.container}>
      {/* ========================================================= */}
      {/* APP NAME */}
      {/* ========================================================= */}
      <View style={styles.row}>
        <Text style={styles.appName}>MinuteMate</Text>
      </View>

      {/* ========================================================= */}
      {/* USER GREETING */}
      {/* FUTURE: Replace "Nikhil" with Logged-In User Name */}
      {/* Example: user?.firstName */}
      {/* ========================================================= */}
      <Text style={styles.greetingMessage}>Hey, Nikhil....</Text>

      {/* ========================================================= */}
      {/* ANIMATED MESSAGE AREA */}
      {/* ========================================================= */}
      <View style={styles.messageContainer}>
        <Animated.Text
          style={[
            styles.heading,
            {
              opacity,
              transform: [{ translateY }],
            },
          ]}
        >
          {messages[currentIndex]}
        </Animated.Text>
      </View>

      <CustomerLocationBar />
    </View>


  );
};

export default CustomerHomeHeader;

const styles = StyleSheet.create({
  container: {
    // backgroundColor: '#0D8EFF', ← Removed, Background Image takes over
    paddingHorizontal: horizontalScale(20),
    paddingTop: verticalScale(5),
    paddingBottom: verticalScale(25),
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  appName: {
    flex: 1,
    color: COLORS.white,
    fontSize: textScale(14),
    fontWeight: '700',
  },

  greetingMessage: {
    marginTop: verticalScale(10),
    color: COLORS.white,
    fontSize: textScale(15),
    opacity: 0.95,
  },

  messageContainer: {
    height: verticalScale(60),
    justifyContent: 'center',
    overflow: 'hidden',
    marginTop: verticalScale(4),
  },

  heading: {
    color: COLORS.white,
    fontSize: textScale(22),
    fontWeight: '700',
    lineHeight: textScale(24),
  },
});
