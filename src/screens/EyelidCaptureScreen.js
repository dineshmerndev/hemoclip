import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '../components/Header';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { StepProgressIndicator } from '../components/StepProgressIndicator';
import { RealCameraView } from '../components/RealCameraView';
import { COLORS } from '../theme/theme';
import { useScreening } from '../context/ScreeningContext';

export const EyelidCaptureScreen = ({ navigation }) => {
  const { setEyelidImage, setCapturedImage, t } = useScreening();

  const handleEyelidPhotoCaptured = (photoUri) => {
    console.log('[✓] Real Eyelid Phone Camera Photo Captured:', photoUri);
    // Requirement: Save Eyelid image (this is the ONLY image sent to the TFLite model)
    setEyelidImage(photoUri);
    setCapturedImage(photoUri);
    // Move to Step 5: AI Analysis
    navigation.navigate('AnalysisScreen');
  };

  return (
    <ScreenWrapper>
      <Header navigation={navigation} />
      <StepProgressIndicator currentStep={4} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.mainBody}>
          <Text style={styles.stepBadgeTitle}>{t.eyelidTitle || "Step 4: Eyelid Screening (AI Target)"}</Text>
          <Text style={styles.headerTitle}>Eyelid Screening</Text>
          <Text style={styles.instructionText}>
            {t.eyelidInstruction || "Pull down the lower eyelid and align it within the guide."}
          </Text>

          {/* AI Model Target Indicator Banner */}
          <View style={styles.aiTargetBanner}>
            <Ionicons name="sparkles" size={18} color={COLORS.primary} style={{ marginRight: 6 }} />
            <Text style={styles.aiTargetBannerText}>
              Primary AI Input: Real phone camera photo will be sent to TensorFlow Lite for Anemia Prediction.
            </Text>
          </View>

          {/* Real Phone Camera Viewfinder */}
          <RealCameraView
            guideType="eyelid"
            guideText="Align Lower Eyelid Here"
            onPhotoCaptured={handleEyelidPhotoCaptured}
          />
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  scrollView: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  mainBody: { flex: 1 },
  stepBadgeTitle: { fontSize: 14, fontWeight: '700', color: COLORS.primary, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 4 },
  headerTitle: { fontSize: 26, fontWeight: '900', color: COLORS.textPrimary },
  instructionText: { fontSize: 16, color: COLORS.textSecondary, marginTop: 4, marginBottom: 12, lineHeight: 22 },
  aiTargetBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    padding: 10,
    borderRadius: 12,
    marginBottom: 14,
  },
  aiTargetBannerText: { fontSize: 12, fontWeight: '700', color: COLORS.primaryDark, flex: 1, lineHeight: 16 },
});
