import React from 'react';
import { View, Text, StyleSheet, StatusBar, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/theme';
import { LargeButton } from '../components/LargeButton';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { useScreening } from '../context/ScreeningContext';

export const SplashScreen = ({ navigation }) => {
  const { t } = useScreening();

  return (
    <ScreenWrapper>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <ScrollView contentContainerStyle={styles.scrollContent} bounces={false}>
        <View style={styles.topDecorative}>
          <View style={styles.circleBg} />
        </View>

        <View style={styles.logoContainer}>
          <View style={styles.iconCircle}>
            <Ionicons name="fitness" size={72} color={COLORS.primary} />
            <View style={styles.dropBadge}>
              <Ionicons name="water" size={30} color={COLORS.white} />
            </View>
          </View>

          <Text style={styles.brandTitle}>HemoClip</Text>
          <View style={styles.divider} />
          <Text style={styles.tagline}>{t.tagline}</Text>

          <View style={styles.infoBox}>
            <Ionicons name="shield-checkmark" size={22} color={COLORS.primary} style={{ marginRight: 8 }} />
            <Text style={styles.infoText}>Non-Invasive Anemia Screening</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <LargeButton
            title={t.startScreening}
            iconName="play-circle-outline"
            onPress={() => navigation.navigate('LanguageScreen')}
          />
          <Text style={styles.footerNote}>Zero Login • Fast & Easy • Rural Healthcare Ready</Text>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  topDecorative: {
    position: 'absolute',
    top: -120,
    alignSelf: 'center',
  },
  circleBg: {
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: COLORS.primaryLight,
    opacity: 0.6,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  iconCircle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: COLORS.primaryLight,
    borderWidth: 4,
    borderColor: COLORS.primaryBorder,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
    marginBottom: 24,
  },
  dropBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  brandTitle: {
    fontSize: 40,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 1,
  },
  divider: {
    width: 60,
    height: 4,
    backgroundColor: COLORS.primaryBorder,
    borderRadius: 2,
    marginVertical: 12,
  },
  tagline: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 28,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    marginTop: 24,
  },
  infoText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  footer: {
    marginTop: 24,
  },
  footerNote: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 10,
    fontWeight: '500',
  },
});
