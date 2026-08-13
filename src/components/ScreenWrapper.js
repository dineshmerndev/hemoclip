import React from 'react';
import { View, StyleSheet, SafeAreaView, Platform } from 'react-native';
import { COLORS } from '../theme/theme';

export const ScreenWrapper = ({ children, style }) => {
  return (
    <SafeAreaView style={styles.outerContainer}>
      <View style={[styles.innerContainer, style]}>
        {children}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: Platform.OS === 'web' ? '#F0F4F8' : COLORS.white,
    alignItems: 'center',
    width: '100%',
  },
  innerContainer: {
    flex: 1,
    width: '100%',
    maxWidth: 520, // Responsive container max-width for web/desktop while 100% on mobile
    backgroundColor: COLORS.white,
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: Platform.OS === 'web' ? 0.12 : 0,
    shadowRadius: 24,
    elevation: Platform.OS === 'web' ? 6 : 0,
    overflow: 'hidden',
  },
});
