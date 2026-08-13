import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Header } from '../components/Header';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { StepProgressIndicator } from '../components/StepProgressIndicator';
import { RealCameraView } from '../components/RealCameraView';
import { COLORS } from '../theme/theme';
import { useScreening } from '../context/ScreeningContext';

export const NailCaptureScreen = ({ navigation }) => {
  const { setNailImage, t } = useScreening();

  const handleNailPhotoCaptured = (photoUri) => {
    console.log('[✓] Real Nail Photo Captured:', photoUri);
    setNailImage(photoUri);
    // Move to Step 4: Eyelid Screening (AI Target)
    navigation.navigate('EyelidCaptureScreen');
  };

  return (
    <ScreenWrapper>
      <Header navigation={navigation} />
      <StepProgressIndicator currentStep={3} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.mainBody}>
          <Text style={styles.stepBadgeTitle}>{t.nailTitle || "Step 3: Nail Screening"}</Text>
          <Text style={styles.headerTitle}>Nail Screening</Text>
          <Text style={styles.instructionText}>
            {t.nailInstruction || "Place your fingernail inside the guide and capture a clear image."}
          </Text>

          {/* Real Phone Camera Viewfinder */}
          <RealCameraView
            guideType="nail"
            guideText="Center Fingernail Bed Here"
            onPhotoCaptured={handleNailPhotoCaptured}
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
  instructionText: { fontSize: 16, color: COLORS.textSecondary, marginTop: 4, marginBottom: 16, lineHeight: 22 },
});
