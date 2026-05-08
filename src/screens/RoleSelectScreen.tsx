import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StatusBar,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types/navigation';
import { radiusScale, verticalScale, textScale, horizontalScale } from '../utils/scale';
import COLORS from '../constants/COLORS';
import ScreenWrapper from '../components/ScreenWrapper';
import IMAGES from '../constants/IMAGES';

// Used for fixed image height — more reliable than flex inside any scroll context
const { height: SCREEN_HEIGHT } = Dimensions.get('window');

type Props = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'RoleSelect'>;
};

const RoleSelectScreen: React.FC<Props> = ({ navigation }) => {
  return (

    <SafeAreaView style={styles.container} edges={['bottom']}>

      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

    <ScreenWrapper statusBarStyle="light-content"safeEdges={['bottom']}>
      <View style={styles.imageContainer}>
        <Image
          source={IMAGES.auth.heroImage}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>MinuteMate</Text>
        </View>
      </View>

      <View style={styles.bottomContainer}>
        <Text style={styles.title}>
          Book Trusted{'\n'}Services Instantly
        </Text>

        <Text style={styles.subtitle}>
          Find skilled professionals for your daily needs with MinuteMate.
        </Text>

        <TouchableOpacity
          style={styles.customerBtn}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Login', { role: 'Customer' })}
        >
          <Text style={styles.customerBtnText}>Continue as Customer</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.providerBtn}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Login', { role: 'Provider' })}
        >
          <Text style={styles.providerBtnText}>Continue as Provider</Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  imageContainer: {
    height: SCREEN_HEIGHT * 0.65,
    borderBottomLeftRadius: radiusScale(35),
    borderBottomRightRadius: radiusScale(35),
    overflow: 'hidden',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  logoContainer: {
    position: 'absolute',
    top: verticalScale(60),
    alignSelf: 'center',
  },

  logoText: {
    fontSize: textScale(34),
    fontWeight: '700',
    color: COLORS.white,
    letterSpacing: 0.5,
  },

  bottomContainer: {
    flex: 1, 
    paddingHorizontal: horizontalScale(24),
    paddingTop: verticalScale(28),
    backgroundColor: COLORS.white,
  },

  title: {
    fontSize: textScale(32),
    fontWeight: '800',
    color: COLORS.black,
    lineHeight: verticalScale(42),
    marginBottom: verticalScale(12),
  },

  subtitle: {
    fontSize: textScale(15),
    color: COLORS.gray,
    lineHeight: verticalScale(24),
    width: '90%',
  },

  customerBtn: {
    backgroundColor: COLORS.primaryBlue,
    marginTop: verticalScale(24),
    paddingVertical: verticalScale(15),
    borderRadius: radiusScale(14),
    alignItems: 'center',
  },

  customerBtnText: {
    color: COLORS.white,
    fontSize: textScale(16),
    fontWeight: '600',
  },

  providerBtn: {
    borderWidth: 2,
    borderColor: COLORS.primaryBlue,
    marginTop: verticalScale(14),
    paddingVertical: verticalScale(15),
    borderRadius: radiusScale(14),
    alignItems: 'center',
  },

  providerBtnText: {
    color: COLORS.primaryBlue,
    fontSize: textScale(16),
    fontWeight: '600',
  },
});

export default RoleSelectScreen;