import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '../components/Header';
import { OptionCard } from '../components/OptionCard';
import { LargeButton } from '../components/LargeButton';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { COLORS } from '../theme/theme';
import { useScreening } from '../context/ScreeningContext';

export const ScanSelectionScreen = ({ navigation }) => {
  const { scanType, setScanType, t, userType } = useScreening();

  // Default to Eyelid Scan as Phase 1 AI Model target
  useEffect(() => {
    if (!scanType) {
      setScanType('eyelid');
    }
  }, []);

  const handleNext = () => {
    if (!scanType) return;
    navigation.navigate('CameraScreen');
  };

  const stepNumber = userType === 'woman' ? 6 : 5;

  return (
    <ScreenWrapper>
      <Header navigation={navigation} step={stepNumber} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.mainBody}>
          <Text style={styles.headerTitle}>{t.selectScan}</Text>
          <Text style={styles.headerSubtitle}>
            Select screening phase. Eyelid Scan is the primary AI target for anemia detection.
          </Text>

          {/* AI Model Target Recommendation Banner */}
          <View style={styles.aiTargetBanner}>
            <Ionicons name="sparkles" size={20} color={COLORS.primary} style={{ marginRight: 8 }} />
            <Text style={styles.aiTargetBannerText}>
              Phase 1 (Recommended): Eyelid Scan uses the AI TFLite Model for direct Anemia Prediction.
            </Text>
          </View>

          <View style={styles.cardGroup}>
            {/* Phase 1: Eyelid Scan (Primary AI Model Target) */}
            <OptionCard
              title={`1. ${t.scanTypes.eyelid.title} (AI Model)`}
              subtitle="Inside lower eyelid (Palpebral conjunctiva) — Recommended for AI Model"
              iconName="eye-outline"
              isSelected={scanType === 'eyelid'}
              onPress={() => setScanType('eyelid')}
            />

            {/* Phase 2: Nail Scan */}
            <OptionCard
              title={`2. ${t.scanTypes.nail.title}`}
              subtitle="Fingernail bed vascular area assessment"
              iconName="finger-print-outline"
              isSelected={scanType === 'nail'}
              onPress={() => setScanType('nail')}
            />

            {/* Phase 3: Palm Scan */}
            <OptionCard
              title={`3. ${t.scanTypes.palm.title}`}
              subtitle="Center palmar surface of hand"
              iconName="hand-left-outline"
              isSelected={scanType === 'palm'}
              onPress={() => setScanType('palm')}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <LargeButton
            title={t.continue}
            iconName="arrow-forward"
            disabled={!scanType}
            onPress={handleNext}
          />
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
  },
  mainBody: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  headerSubtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: 6,
    marginBottom: 14,
    lineHeight: 22,
  },
  aiTargetBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    padding: 12,
    borderRadius: 14,
    marginBottom: 16,
  },
  aiTargetBannerText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primaryDark,
    flex: 1,
    lineHeight: 18,
  },
  cardGroup: {
    marginTop: 4,
  },
  footer: {
    marginTop: 20,
  },
});
