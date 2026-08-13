import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Header } from '../components/Header';
import { OptionCard } from '../components/OptionCard';
import { LargeButton } from '../components/LargeButton';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { COLORS } from '../theme/theme';
import { useScreening } from '../context/ScreeningContext';

export const LanguageScreen = ({ navigation }) => {
  const { language, setLanguage, t } = useScreening();

  const handleSelectLanguage = (langKey) => {
    setLanguage(langKey);
  };

  const handleNext = () => {
    navigation.navigate('SelectUserScreen');
  };

  return (
    <ScreenWrapper>
      <Header navigation={navigation} step={1} />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.mainBody}>
          <Text style={styles.headerTitle}>{t.selectLanguage}</Text>
          <Text style={styles.headerSubtitle}>
            Choose your preferred language for the screening session.
          </Text>

          <View style={styles.cardGroup}>
            <OptionCard
              title="தமிழ்"
              nativeText="Tamil"
              iconName="language-outline"
              isSelected={language === 'ta'}
              onPress={() => handleSelectLanguage('ta')}
            />

            <OptionCard
              title="English"
              nativeText="English"
              iconName="globe-outline"
              isSelected={language === 'en'}
              onPress={() => handleSelectLanguage('en')}
            />

            <OptionCard
              title="हिंदी"
              nativeText="Hindi"
              iconName="book-outline"
              isSelected={language === 'hi'}
              onPress={() => handleSelectLanguage('hi')}
            />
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
    paddingBottom: 20,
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
