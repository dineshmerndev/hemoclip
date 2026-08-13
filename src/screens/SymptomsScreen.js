import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Header } from '../components/Header';
import { OptionCard } from '../components/OptionCard';
import { LargeButton } from '../components/LargeButton';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { StepProgressIndicator } from '../components/StepProgressIndicator';
import { COLORS } from '../theme/theme';
import { useScreening } from '../context/ScreeningContext';

export const SymptomsScreen = ({ navigation }) => {
  const { symptoms, toggleSymptom, t } = useScreening();

  const handleNext = () => {
    // Move to Step 2: Palm Capture
    navigation.navigate('PalmCaptureScreen');
  };

  return (
    <ScreenWrapper>
      <Header navigation={navigation} />

      {/* Progress Indicator: Symptoms -> Palm -> Nail -> Eyelid -> Analysis -> Result */}
      <StepProgressIndicator currentStep={1} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.mainBody}>
          <Text style={styles.stepBadgeTitle}>{t.symptomsTitle || "Step 1: Symptoms"}</Text>
          <Text style={styles.headerQuestion}>{t.symptomsQuestion || "Do you currently have any of these symptoms?"}</Text>

          <View style={styles.cardGroup}>
            <OptionCard
              title={t.symptoms.fatigue || "Fatigue"}
              subtitle="Feeling unusually tired or weak"
              iconName="battery-dead-outline"
              isSelected={symptoms.includes('fatigue')}
              onPress={() => toggleSymptom('fatigue')}
            />

            <OptionCard
              title={t.symptoms.dizziness || "Dizziness"}
              subtitle="Feeling lightheaded or faint"
              iconName="sync-outline"
              isSelected={symptoms.includes('dizziness')}
              onPress={() => toggleSymptom('dizziness')}
            />

            <OptionCard
              title={t.symptoms.paleSkin || "Pale Skin"}
              subtitle="Noticeable pallor on skin or nails"
              iconName="color-palette-outline"
              isSelected={symptoms.includes('paleSkin')}
              onPress={() => toggleSymptom('paleSkin')}
            />

            <OptionCard
              title={t.symptoms.breathlessness || "Breathlessness"}
              subtitle="Shortness of breath during normal activity"
              iconName="pulse-outline"
              isSelected={symptoms.includes('breathlessness')}
              onPress={() => toggleSymptom('breathlessness')}
            />

            <OptionCard
              title={t.symptoms.none || "No Symptoms Experienced"}
              iconName="checkmark-circle-outline"
              isSelected={symptoms.includes('none')}
              onPress={() => toggleSymptom('none')}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <LargeButton
            title={t.continue || "Continue to Palm Capture"}
            iconName="arrow-forward"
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
    paddingTop: 16,
    paddingBottom: 24,
  },
  mainBody: {
    flex: 1,
  },
  stepBadgeTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  headerQuestion: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 16,
    lineHeight: 30,
  },
  cardGroup: {
    marginTop: 2,
  },
  footer: {
    marginTop: 20,
  },
});
