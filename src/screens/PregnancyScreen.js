import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Header } from '../components/Header';
import { OptionCard } from '../components/OptionCard';
import { LargeButton } from '../components/LargeButton';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { COLORS } from '../theme/theme';
import { useScreening } from '../context/ScreeningContext';

export const PregnancyScreen = ({ navigation }) => {
  const { isPregnant, setIsPregnant, t } = useScreening();

  const handleNext = () => {
    if (isPregnant === null) return;
    navigation.navigate('SymptomsScreen');
  };

  return (
    <ScreenWrapper>
      <Header navigation={navigation} step={4} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.mainBody}>
          <Text style={styles.headerTitle}>{t.pregnancyStatus}</Text>
          <Text style={styles.headerSubtitle}>
            Pregnancy affects physiological blood volume and hemoglobin diagnostic thresholds.
          </Text>

          <View style={styles.cardGroup}>
            <OptionCard
              title={t.pregnant}
              iconName="heart-circle-outline"
              isSelected={isPregnant === true}
              onPress={() => setIsPregnant(true)}
            />

            <OptionCard
              title={t.notPregnant}
              iconName="close-circle-outline"
              isSelected={isPregnant === false}
              onPress={() => setIsPregnant(false)}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <LargeButton
            title={t.continue}
            iconName="arrow-forward"
            disabled={isPregnant === null}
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
    marginBottom: 16,
    lineHeight: 23,
  },
  cardGroup: {
    marginTop: 4,
  },
  footer: {
    marginTop: 20,
  },
});
