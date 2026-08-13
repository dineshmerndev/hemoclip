import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Header } from '../components/Header';
import { OptionCard } from '../components/OptionCard';
import { LargeButton } from '../components/LargeButton';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { COLORS } from '../theme/theme';
import { useScreening } from '../context/ScreeningContext';

export const SelectUserScreen = ({ navigation }) => {
  const { userType, setUserType, t } = useScreening();

  const handleNext = () => {
    if (!userType) return;
    navigation.navigate('AgeSelectionScreen');
  };

  return (
    <ScreenWrapper>
      <Header navigation={navigation} step={2} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.mainBody}>
          <Text style={styles.headerTitle}>{t.selectUser}</Text>
          <Text style={styles.headerSubtitle}>
            Select the patient category to adjust clinical hemoglobin reference thresholds.
          </Text>

          <View style={styles.cardGroup}>
            <OptionCard
              title={t.woman}
              iconName="woman-outline"
              isSelected={userType === 'woman'}
              onPress={() => setUserType('woman')}
            />

            <OptionCard
              title={t.child}
              iconName="body-outline"
              isSelected={userType === 'child'}
              onPress={() => setUserType('child')}
            />

            <OptionCard
              title={t.man}
              iconName="man-outline"
              isSelected={userType === 'man'}
              onPress={() => setUserType('man')}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <LargeButton
            title={t.continue}
            iconName="arrow-forward"
            disabled={!userType}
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
