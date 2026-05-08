import React from 'react';
import {
  ScrollView,
  StyleSheet,
  StatusBar,
  StatusBarStyle,
  ViewStyle,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import COLORS from '../constants/COLORS';

interface ScreenWrapperProps {
  children: React.ReactNode;
  backgroundColor?: string;
  statusBarStyle?: StatusBarStyle;
  statusBarColor?: string;
  horizontalPadding?: number;
  containerStyle?: ViewStyle;
  contentStyle?: ViewStyle;
  safeEdges?: Array<'top' | 'bottom' | 'left' | 'right'>;
  avoidKeyboard?: boolean;
  scrollEnabled?: boolean;
}

const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  backgroundColor = COLORS.white,
  statusBarStyle = 'dark-content',
  statusBarColor = 'transparent',
  horizontalPadding = 0,
  containerStyle,
  contentStyle,
  safeEdges = ['bottom'],
  avoidKeyboard = false,
  scrollEnabled = true,
}) => {
  const content = (
    <SafeAreaView
      style={[styles.container, { backgroundColor }, containerStyle]}
      edges={safeEdges}
    >
      <StatusBar
        barStyle={statusBarStyle}
        translucent
        backgroundColor={statusBarColor}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingHorizontal: horizontalPadding },
          contentStyle,
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        bounces={true}
        scrollEnabled={scrollEnabled}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );

  // KeyboardAvoidingView wraps everything when avoidKeyboard is true
  // Prevents keyboard from hiding TextInput fields on Login/Register screens
  if (avoidKeyboard) {
    return (
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {content}
      </KeyboardAvoidingView>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});

export default ScreenWrapper;