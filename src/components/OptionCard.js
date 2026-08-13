import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/theme';

export const OptionCard = ({
  title,
  subtitle,
  iconName,
  iconComponent,
  isSelected = false,
  onPress,
  style,
  nativeText,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.card,
        isSelected ? styles.selectedCard : styles.unselectedCard,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={styles.leftSection}>
        {iconComponent ? (
          iconComponent
        ) : iconName ? (
          <View style={[styles.iconBox, isSelected && styles.selectedIconBox]}>
            <Ionicons
              name={iconName}
              size={30}
              color={isSelected ? COLORS.white : COLORS.primary}
            />
          </View>
        ) : null}

        <View style={styles.textContainer}>
          <Text style={[styles.title, isSelected && styles.selectedTitle]}>
            {title}
          </Text>
          {nativeText && (
            <Text style={[styles.nativeText, isSelected && styles.selectedNativeText]}>
              {nativeText}
            </Text>
          )}
          {subtitle && (
            <Text style={[styles.subtitle, isSelected && styles.selectedSubtitle]}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>

      <View style={[styles.checkbox, isSelected && styles.selectedCheckbox]}>
        {isSelected && (
          <Ionicons name="checkmark-sharp" size={20} color={COLORS.white} />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderRadius: 20,
    marginVertical: 8,
    elevation: 2,
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  unselectedCard: {
    backgroundColor: COLORS.cardBg,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
  },
  selectedCard: {
    backgroundColor: COLORS.primaryLight,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 12,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  selectedIconBox: {
    backgroundColor: COLORS.primary,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    lineHeight: 26,
  },
  selectedTitle: {
    color: COLORS.primaryDark,
  },
  nativeText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.primary,
    marginTop: 2,
  },
  selectedNativeText: {
    color: COLORS.primaryDark,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginTop: 4,
    lineHeight: 20,
  },
  selectedSubtitle: {
    color: COLORS.primaryDark,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: COLORS.gray300,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  selectedCheckbox: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
});
