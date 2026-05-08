import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ImageSourcePropType,
  Dimensions,
} from 'react-native';
import COLORS from '../constants/COLORS';
import {
  horizontalScale,
  verticalScale,
  textScale,
  radiusScale,
} from '../utils/scale';

// ─────────────────────────────────────────────
// BUTTON CONFIG
// ─────────────────────────────────────────────
interface AlertButton {
  text: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'danger';
}

// ─────────────────────────────────────────────
// PROPS
// ─────────────────────────────────────────────
interface CustomAlertProps {
  visible: boolean;
  onClose: () => void;

  // Pass any local PNG/JPG:  require('../assets/images/success.png')
  // Pass any remote image:   { uri: 'https://...' }
  // GIF on Android only:     require('../assets/gifs/loading.gif')
  image?: ImageSourcePropType;
  imageSize?: number;

  title?: string;
  description?: string;

  primaryButton?: AlertButton;
  secondaryButton?: AlertButton;

  closeOnBackdropPress?: boolean;
}

const CustomAlert: React.FC<CustomAlertProps> = ({
  visible,
  onClose,
  image,
  imageSize = 120,
  title,
  description,
  primaryButton,
  secondaryButton,
  closeOnBackdropPress = true,
}) => {

  const hasBothButtons = !!primaryButton && !!secondaryButton;

  const getBtnStyle = (variant: AlertButton['variant'] = 'primary') => {
    switch (variant) {
      case 'outline': return [styles.btn, styles.btnOutline];
      case 'danger':  return [styles.btn, styles.btnDanger];
      default:        return [styles.btn, styles.btnPrimary];
    }
  };

  const getBtnTextStyle = (variant: AlertButton['variant'] = 'primary') => {
    switch (variant) {
      case 'outline': return [styles.btnText, styles.btnTextOutline];
      case 'danger':  return [styles.btnText, styles.btnTextDanger];
      default:        return [styles.btnText, styles.btnTextPrimary];
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={closeOnBackdropPress ? onClose : undefined}
      >
        <TouchableOpacity style={styles.card} activeOpacity={1} onPress={() => {}}>

          {/* IMAGE — PNG / JPG / GIF (Android only for GIF animation) */}
          {image && (
            <Image
              source={image}
              style={[
                styles.image,
                {
                  width: horizontalScale(imageSize),
                  height: horizontalScale(imageSize),
                },
              ]}
              resizeMode="contain"
            />
          )}

          {/* TITLE */}
          {title && <Text style={styles.title}>{title}</Text>}

          {/* DESCRIPTION */}
          {description && <Text style={styles.description}>{description}</Text>}

          {/* BUTTONS */}
          {(primaryButton || secondaryButton) && (
            <View style={[
              styles.buttonRow,
              !hasBothButtons && styles.buttonRowSingle,
            ]}>

              {secondaryButton && (
                <TouchableOpacity
                  style={[
                    getBtnStyle(secondaryButton.variant ?? 'outline'),
                    hasBothButtons && styles.btnHalf,
                  ]}
                  onPress={secondaryButton.onPress}
                  activeOpacity={0.8}
                >
                  <Text style={getBtnTextStyle(secondaryButton.variant ?? 'outline')}>
                    {secondaryButton.text}
                  </Text>
                </TouchableOpacity>
              )}

              {primaryButton && (
                <TouchableOpacity
                  style={[
                    getBtnStyle(primaryButton.variant ?? 'primary'),
                    hasBothButtons && styles.btnHalf,
                  ]}
                  onPress={primaryButton.onPress}
                  activeOpacity={0.8}
                >
                  <Text style={getBtnTextStyle(primaryButton.variant ?? 'primary')}>
                    {primaryButton.text}
                  </Text>
                </TouchableOpacity>
              )}

            </View>
          )}

        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: horizontalScale(32),
  },

  card: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: radiusScale(28),
    paddingHorizontal: horizontalScale(24),
    paddingVertical: verticalScale(32),
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 10,
  },

  image: {
    borderRadius: radiusScale(12),
    marginBottom: verticalScale(20),
  },

  title: {
    fontSize: textScale(20),
    fontWeight: '700',
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: verticalScale(10),
    lineHeight: verticalScale(28),
  },

  description: {
    fontSize: textScale(14),
    color: COLORS.gray,
    textAlign: 'center',
    lineHeight: verticalScale(22),
    marginBottom: verticalScale(8),
  },

  buttonRow: {
    flexDirection: 'row',
    gap: horizontalScale(12),
    marginTop: verticalScale(24),
    width: '100%',
  },

  buttonRowSingle: {
    justifyContent: 'center',
  },

  btn: {
    paddingVertical: verticalScale(13),
    borderRadius: radiusScale(30),
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },

  btnHalf:         { flex: 1 },
  btnPrimary:      { backgroundColor: COLORS.primaryBlue },
  btnOutline:      { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: COLORS.border },
  btnDanger:       { backgroundColor: '#EF4444' },
  btnText:         { fontSize: textScale(15), fontWeight: '600' },
  btnTextPrimary:  { color: COLORS.white },
  btnTextOutline:  { color: COLORS.black },
  btnTextDanger:   { color: COLORS.white },
});

export default CustomAlert;