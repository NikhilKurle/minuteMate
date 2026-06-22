import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Props {
  children: React.ReactNode;
  statusBarStyle?: 'light-content' | 'dark-content';
}

const SafeAreaContext: React.FC<Props> = ({
  children,
  statusBarStyle = 'dark-content',
}) => {
  return (
    <>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle={statusBarStyle}
      />

      <SafeAreaView
        edges={['top']}
        style={styles.container}
      >
        <View style={styles.container}>
          {children}
        </View>
      </SafeAreaView>
    </>
  );
};

export default SafeAreaContext;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});