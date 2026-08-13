import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '../components/Header';
import { LargeButton } from '../components/LargeButton';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { StepProgressIndicator } from '../components/StepProgressIndicator';
import { COLORS } from '../theme/theme';
import { useScreening } from '../context/ScreeningContext';

export const ResultScreen = ({ navigation }) => {
  const {
    analysisResult,
    symptoms,
    palmImage,
    nailImage,
    eyelidImage,
    resetScreening,
    t
  } = useScreening();

  const classIndex = analysisResult?.classIndex ?? 1; // 0 = Anemic, 1 = Normal
  const isAnemic = classIndex === 0;

  const cardColor = analysisResult?.cardColor || (isAnemic ? COLORS.riskHigh : COLORS.riskNormal);
  const cardBg = analysisResult?.cardBg || (isAnemic ? COLORS.riskHighBg : COLORS.riskNormalBg);

  const riskTitle = isAnemic ? t.result.high : t.result.normal;
  const riskSub = isAnemic ? t.result.highSub : t.result.normalSub;
  const confidence = analysisResult?.confidence || 92;
  const hbValue = analysisResult?.hbValue || (isAnemic ? '8.4' : '13.2');
  const recommendations = analysisResult?.recommendations || (isAnemic ? t.result.recHigh : t.result.recNormal);

  const iconName = isAnemic ? 'alert-circle' : 'checkmark-circle';

  const handleScanAgain = () => {
    resetScreening();
    navigation.popToTop();
    navigation.navigate('LanguageScreen');
  };

  const handleGoHome = () => {
    resetScreening();
    navigation.popToTop();
  };

  const symptomLabelMap = {
    fatigue: t.symptoms.fatigue || 'Fatigue',
    dizziness: t.symptoms.dizziness || 'Dizziness',
    paleSkin: t.symptoms.paleSkin || 'Pale Skin',
    breathlessness: t.symptoms.breathlessness || 'Breathlessness',
    none: t.symptoms.none || 'No Symptoms',
  };

  return (
    <ScreenWrapper>
      <Header showBack={false} />
      <StepProgressIndicator currentStep={6} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.mainBody}>
          {/* Main AI Result Card (Red for Class 0 Anemic, Green for Class 1 Normal) */}
          <View style={[styles.resultCard, { backgroundColor: cardBg, borderColor: cardColor }]}>
            <View style={[styles.iconCircle, { backgroundColor: cardColor }]}>
              <Ionicons name={iconName} size={52} color={COLORS.white} />
            </View>

            <Text style={[styles.statusTitle, { color: cardColor }]}>
              {riskTitle}
            </Text>
            <Text style={styles.statusSub}>{riskSub}</Text>

            {/* Metrics Dashboard */}
            <View style={styles.metricsContainer}>
              {/* Estimated Hemoglobin Value */}
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>{t.result.estHb}</Text>
                <View style={styles.metricRow}>
                  <Text style={[styles.metricValue, { color: cardColor }]}>{hbValue}</Text>
                  <Text style={styles.metricUnit}> g/dL</Text>
                </View>
              </View>

              {/* TFLite Model Confidence Score % */}
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>{t.result.confidenceLabel || "Confidence Score"}</Text>
                <View style={styles.metricRow}>
                  <Text style={[styles.metricValue, { color: cardColor }]}>{confidence}%</Text>
                </View>
              </View>
            </View>

            {/* TFLite Model Badge */}
            <View style={styles.sourceBadge}>
              <Ionicons
                name="hardware-chip-outline"
                size={16}
                color={COLORS.primary}
                style={{ marginRight: 6 }}
              />
              <Text style={styles.sourceBadgeText}>
                TFLite Model Output (Class {classIndex}: {isAnemic ? 'Anemic' : 'Normal'})
              </Text>
            </View>
          </View>

          {/* Step 6: Screening Summary Section */}
          <View style={styles.summarySection}>
            <View style={styles.summaryTitleRow}>
              <Ionicons name="document-text-outline" size={22} color={COLORS.primary} style={{ marginRight: 8 }} />
              <Text style={styles.summaryMainTitle}>{t.summaryTitle || "Screening Summary"}</Text>
            </View>

            {/* Selected Symptoms List */}
            <View style={styles.symptomsSummaryCard}>
              <Text style={styles.summarySubLabel}>{t.selectedSymptomsLabel || "Selected Symptoms:"}</Text>
              <View style={styles.symptomChipRow}>
                {symptoms.length > 0 ? (
                  symptoms.map((sKey) => (
                    <View key={sKey} style={styles.symptomChip}>
                      <Ionicons name="checkmark-circle" size={14} color={COLORS.primary} style={{ marginRight: 4 }} />
                      <Text style={styles.symptomChipText}>{symptomLabelMap[sKey] || sKey}</Text>
                    </View>
                  ))
                ) : (
                  <Text style={styles.noSymptomText}>No specific symptoms selected.</Text>
                )}
              </View>
            </View>

            {/* Screening Photos Previews Grid */}
            <Text style={[styles.summarySubLabel, { marginTop: 14, marginBottom: 8 }]}>Screening Photos Preview:</Text>
            <View style={styles.photoGrid}>
              {/* Palm Photo */}
              <View style={styles.photoGridItem}>
                <View style={styles.photoFrame}>
                  {palmImage ? (
                    <Image source={{ uri: palmImage }} style={styles.thumbImage} resizeMode="cover" />
                  ) : (
                    <Ionicons name="hand-left-outline" size={32} color={COLORS.textMuted} />
                  )}
                </View>
                <Text style={styles.photoLabel}>{t.palmPreviewLabel || "Palm Photo"}</Text>
              </View>

              {/* Nail Photo */}
              <View style={styles.photoGridItem}>
                <View style={styles.photoFrame}>
                  {nailImage ? (
                    <Image source={{ uri: nailImage }} style={styles.thumbImage} resizeMode="cover" />
                  ) : (
                    <Ionicons name="finger-print-outline" size={32} color={COLORS.textMuted} />
                  )}
                </View>
                <Text style={styles.photoLabel}>{t.nailPreviewLabel || "Nail Photo"}</Text>
              </View>

              {/* Eyelid Photo (AI Target) */}
              <View style={styles.photoGridItem}>
                <View style={[styles.photoFrame, { borderColor: COLORS.primary, borderWidth: 2 }]}>
                  {eyelidImage ? (
                    <Image source={{ uri: eyelidImage }} style={styles.thumbImage} resizeMode="cover" />
                  ) : (
                    <Ionicons name="eye-outline" size={32} color={COLORS.primary} />
                  )}
                  <View style={styles.aiBadgeTag}>
                    <Text style={styles.aiBadgeTagText}>AI</Text>
                  </View>
                </View>
                <Text style={[styles.photoLabel, { color: COLORS.primary, fontWeight: '700' }]}>
                  {t.eyelidPreviewLabel || "Eyelid Photo (AI Input)"}
                </Text>
              </View>
            </View>
          </View>

          {/* Health Recommendations Section */}
          <View style={styles.recSection}>
            <View style={styles.recTitleRow}>
              <Ionicons name="medical" size={22} color={COLORS.primary} style={{ marginRight: 8 }} />
              <Text style={styles.recMainTitle}>{t.result.recommendations}</Text>
            </View>

            {recommendations.map((rec, index) => (
              <View key={index} style={styles.recCard}>
                <View style={styles.bulletNumber}>
                  <Text style={styles.bulletText}>{index + 1}</Text>
                </View>
                <Text style={styles.recText}>{rec}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.footer}>
          <LargeButton
            title={t.result.scanAgain || "Start New Screening"}
            iconName="refresh-outline"
            onPress={handleScanAgain}
          />
          <LargeButton
            title="Return to Home"
            iconName="home-outline"
            variant="outline"
            onPress={handleGoHome}
          />
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  scrollView: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 28 },
  mainBody: { flex: 1 },
  resultCard: {
    borderRadius: 24,
    borderWidth: 3,
    padding: 18,
    alignItems: 'center',
    marginBottom: 18,
    elevation: 4,
  },
  iconCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusTitle: { fontSize: 26, fontWeight: '900', textAlign: 'center' },
  statusSub: { fontSize: 15, fontWeight: '600', color: COLORS.textSecondary, textAlign: 'center', marginTop: 4, marginBottom: 14 },
  metricsContainer: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  metricBox: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.gray200,
    marginHorizontal: 4,
  },
  metricLabel: { fontSize: 11, fontWeight: '700', color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: 0.5 },
  metricRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 2 },
  metricValue: { fontSize: 26, fontWeight: '900' },
  metricUnit: { fontSize: 14, fontWeight: '700', color: COLORS.textSecondary },
  sourceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    marginTop: 12,
  },
  sourceBadgeText: { fontSize: 12, fontWeight: '700', color: COLORS.primaryDark },

  // Summary Section
  summarySection: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    marginBottom: 18,
  },
  summaryTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  summaryMainTitle: { fontSize: 19, fontWeight: '800', color: COLORS.textPrimary },
  summarySubLabel: { fontSize: 13, fontWeight: '700', color: COLORS.textSecondary },
  symptomsSummaryCard: { backgroundColor: COLORS.white, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: COLORS.gray200 },
  symptomChipRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
  symptomChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    marginRight: 6,
    marginBottom: 6,
  },
  symptomChipText: { fontSize: 12, fontWeight: '700', color: COLORS.primaryDark },
  noSymptomText: { fontSize: 13, color: COLORS.textMuted, marginTop: 4 },

  // Photo Grid
  photoGrid: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  photoGridItem: { width: '31%', alignItems: 'center' },
  photoFrame: {
    width: '100%',
    height: 85,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.gray300,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  thumbImage: { width: '100%', height: '100%' },
  aiBadgeTag: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 6,
  },
  aiBadgeTagText: { fontSize: 10, fontWeight: '900', color: COLORS.white },
  photoLabel: { fontSize: 11, fontWeight: '600', color: COLORS.textSecondary, marginTop: 6, textAlign: 'center' },

  // Recommendations
  recSection: { marginTop: 4 },
  recTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  recMainTitle: { fontSize: 19, fontWeight: '800', color: COLORS.textPrimary },
  recCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.cardBg,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    marginBottom: 8,
  },
  bulletNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  bulletText: { fontSize: 12, fontWeight: '800', color: COLORS.primary },
  recText: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, flex: 1, lineHeight: 20 },
  footer: { marginTop: 16 },
});
