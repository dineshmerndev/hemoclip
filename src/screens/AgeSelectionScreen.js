import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '../components/Header';
import { LargeButton } from '../components/LargeButton';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { COLORS } from '../theme/theme';
import { useScreening } from '../context/ScreeningContext';

export const AgeSelectionScreen = ({ navigation }) => {
  const { age, setAge, userType, t } = useScreening();

  const handleIncrement = (val) => {
    const nextAge = Math.min(80, Math.max(0, age + val));
    setAge(nextAge);
  };

  const handleNext = () => {
    if (userType === 'woman') {
      navigation.navigate('PregnancyScreen');
    } else {
      navigation.navigate('SymptomsScreen');
    }
  };

  return (
    <ScreenWrapper>
      <Header navigation={navigation} step={3} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.mainBody}>
          <Text style={styles.headerTitle}>{t.selectAge}</Text>
          <Text style={styles.headerSubtitle}>
            Adjust slider or tap buttons to specify patient age.
          </Text>

          <View style={styles.ageDisplayCard}>
            <Text style={styles.ageNumber}>{age}</Text>
            <Text style={styles.ageLabel}>{t.yearsOld}</Text>
          </View>

          {/* Quick Stepper Buttons for Elderly Usability */}
          <View style={styles.stepperRow}>
            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => handleIncrement(-5)}
              activeOpacity={0.7}
            >
              <Text style={styles.stepBtnText}>-5</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => handleIncrement(-1)}
              activeOpacity={0.7}
            >
              <Ionicons name="remove" size={28} color={COLORS.primary} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => handleIncrement(1)}
              activeOpacity={0.7}
            >
              <Ionicons name="add" size={28} color={COLORS.primary} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => handleIncrement(5)}
              activeOpacity={0.7}
            >
              <Text style={styles.stepBtnText}>+5</Text>
            </TouchableOpacity>
          </View>

          {/* Interactive Slider */}
          <View style={styles.sliderContainer}>
            <Slider
              style={styles.slider}
              minimumValue={0}
              maximumValue={80}
              step={1}
              value={age}
              onValueChange={(val) => setAge(val)}
              minimumTrackTintColor={COLORS.primary}
              maximumTrackTintColor={COLORS.gray300}
              thumbTintColor={COLORS.primary}
            />
            <View style={styles.sliderLabels}>
              <Text style={styles.minMaxText}>0 yrs</Text>
              <Text style={styles.minMaxText}>40 yrs</Text>
              <Text style={styles.minMaxText}>80 yrs</Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <LargeButton
            title={t.continue}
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
    fontSize: 17,
    color: COLORS.textSecondary,
    marginTop: 6,
    marginBottom: 20,
    lineHeight: 23,
  },
  ageDisplayCard: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    marginVertical: 6,
  },
  ageNumber: {
    fontSize: 56,
    fontWeight: '900',
    color: COLORS.primary,
    lineHeight: 62,
  },
  ageLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primaryDark,
    marginTop: 2,
  },
  stepperRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
  },
  stepBtn: {
    flex: 1,
    height: 50,
    marginHorizontal: 4,
    borderRadius: 14,
    backgroundColor: COLORS.gray100,
    borderWidth: 2,
    borderColor: COLORS.gray300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepBtnText: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },
  sliderContainer: {
    marginTop: 8,
  },
  slider: {
    width: '100%',
    height: 44,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  minMaxText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  footer: {
    marginTop: 20,
  },
});
