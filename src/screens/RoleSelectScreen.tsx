import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  Animated,
  ImageBackground,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types/navigation';
import {
  radiusScale,
  verticalScale,
  textScale,
  horizontalScale,
} from '../utils/scale';
import COLORS from '../constants/COLORS';
import ScreenWrapper from '../components/ScreenWrapper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import IMAGES from '../constants/IMAGES';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'RoleSelect'>;
};

const RoleSelectScreen: React.FC<Props> = ({ navigation }) => {
  // =========================================================
  // ANIMATION REFS
  // =========================================================

  // Header elements
  const logoAnim = useRef(new Animated.Value(0)).current;
  const titleAnim = useRef(new Animated.Value(0)).current;
  const subtitleAnim = useRef(new Animated.Value(0)).current;

  // Cards
  const customerCardAnim = useRef(new Animated.Value(0)).current;
  const providerCardAnim = useRef(new Animated.Value(0)).current;

  // =========================================================
  // ANIMATION SETUP
  // =========================================================

  const makeFadeSlide = (
    anim: Animated.Value,
    delay: number,
    fromY: number = 24,
  ) =>
    Animated.parallel([
      Animated.timing(anim, {
        toValue: 1,
        duration: 480,
        delay,
        useNativeDriver: true,
      }),
    ]);

  useEffect(() => {
    Animated.stagger(90, [
      makeFadeSlide(logoAnim, 0),
      makeFadeSlide(titleAnim, 0),
      makeFadeSlide(subtitleAnim, 0),
      makeFadeSlide(customerCardAnim, 0),
      makeFadeSlide(providerCardAnim, 0),
    ]).start();
  }, []);

  const makeStyle = (anim: Animated.Value, translateY: number = 28) => ({
    opacity: anim,
    transform: [
      {
        translateY: anim.interpolate({
          inputRange: [0, 1],
          outputRange: [translateY, 0],
        }),
      },
    ],
  });
  const insets = useSafeAreaInsets();
  // =========================================================
  // RENDER
  // =========================================================

 return (
  <ImageBackground
    source={IMAGES.headerimgs.headerBg}
    style={styles.container}
    resizeMode="cover"
  >
    <StatusBar
      barStyle="light-content"
      translucent
      backgroundColor="transparent"
    />

    <View style={styles.centerContainer}>
      {/* ========================================================= */}
      {/* TITLE */}
      {/* ========================================================= */}
      <Animated.Text
        style={[styles.welcomeTitle, makeStyle(titleAnim, 20)]}
      >
        Welcome to MinuteMate
      </Animated.Text>

      <Animated.Text
        style={[styles.welcomeSubTitle, makeStyle(subtitleAnim, 20)]}
      >
        Tell us who you are to get started
      </Animated.Text>

      {/* ========================================================= */}
      {/* CUSTOMER CARD */}
      {/* ========================================================= */}
      <Animated.View
        style={[
          makeStyle(customerCardAnim, 40),
          styles.cardWrapper,
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.roleCard}
          onPress={() =>
            navigation.navigate('Login', {
              role: 'Customer',
            })
          }
        >
          <View style={styles.cardLeftSection}>
            <View style={styles.customerIconContainer}>
              <Ionicons
                name="home"
                size={30}
                color={COLORS.primary}
              />
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.roleTitle}>
                Customer
              </Text>

              <Text style={styles.roleDescription}>
                I want to book reliable home{'\n'}
                services
              </Text>
            </View>
          </View>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* ========================================================= */}
      {/* PROVIDER CARD */}
      {/* ========================================================= */}
      <Animated.View
        style={[
          makeStyle(providerCardAnim, 56),
          styles.cardWrapper,
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.roleCard}
          onPress={() =>
            navigation.navigate('Login', {
              role: 'Provider',
            })
          }
        >
          <View style={styles.cardLeftSection}>
            <View style={styles.providerIconContainer}>
              <MaterialCommunityIcons
                name="hammer-wrench"
                size={30}
                color="#FF7200"
              />
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.roleTitle}>
                Provider
              </Text>

              <Text style={styles.roleDescription}>
                I want to offer my professional{'\n'}
                services
              </Text>
            </View>
          </View>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  </ImageBackground>
);
};

const styles = StyleSheet.create({
  /* ========================================================= */
  /* SCREEN */
  /* ========================================================= */

  container: {
    flex: 1,
  },

  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: horizontalScale(24),
  },

  /* ========================================================= */
  /* TITLE SECTION */
  /* ========================================================= */

  welcomeTitle: {
    color: COLORS.white,
    fontSize: textScale(30),
    fontWeight: '800',
    textAlign: 'center',
  },

  welcomeSubTitle: {
    color: COLORS.successLight,
    fontSize: textScale(16),
    fontWeight: '500',
    textAlign: 'center',

    marginTop: verticalScale(8),
    marginBottom: verticalScale(40),

  },

  /* ========================================================= */
  /* CARD WRAPPER */
  /* ========================================================= */

  cardWrapper: {
    width: '100%',
    marginBottom: verticalScale(12),
  },

  /* ========================================================= */
  /* ROLE CARD */
  /* ========================================================= */

  roleCard: {
    borderWidth: 1,
    borderColor: COLORS.lightGray,

    borderRadius: radiusScale(20),

    paddingHorizontal: horizontalScale(24),
    paddingVertical: verticalScale(24),

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

  },

  cardLeftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  /* ========================================================= */
  /* CUSTOMER ICON */
  /* ========================================================= */

  customerIconContainer: {
    width: horizontalScale(72),
    height: horizontalScale(72),

    borderRadius: radiusScale(36),

    backgroundColor: '#DCEBFF',

    justifyContent: 'center',
    alignItems: 'center',

    marginRight: horizontalScale(18),
  },

  /* ========================================================= */
  /* PROVIDER ICON */
  /* ========================================================= */

  providerIconContainer: {
    width: horizontalScale(72),
    height: horizontalScale(72),

    borderRadius: radiusScale(36),

    backgroundColor: '#FFE7D3',

    justifyContent: 'center',
    alignItems: 'center',

    marginRight: horizontalScale(18),
  },

  /* ========================================================= */
  /* TEXT */
  /* ========================================================= */

  textContainer: {
    flex: 1,
  },

  roleTitle: {
    fontSize: textScale(18),
    fontWeight: '800',

    color: COLORS.white,

    marginBottom: verticalScale(6),


  },

  roleDescription: {
    fontSize: textScale(13),
    color: COLORS.white,

    lineHeight: verticalScale(20),


  },

  /* ========================================================= */
  /* ARROW */
  /* ========================================================= */

  arrow: {
    fontSize: textScale(42),
    color: COLORS.white,
    fontWeight: '300',
  },
});

export default RoleSelectScreen;
