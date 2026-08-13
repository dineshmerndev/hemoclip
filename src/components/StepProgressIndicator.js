import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/theme';

export const StepProgressIndicator = ({ currentStep = 1 }) => {
  const steps = [
    { number: 1, label: 'Symptoms', icon: 'clipboard-outline' },
    { number: 2, label: 'Palm', icon: 'hand-left-outline' },
    { number: 3, label: 'Nail', icon: 'finger-print-outline' },
    { number: 4, label: 'Eyelid (AI)', icon: 'eye-outline' },
    { number: 5, label: 'Analysis', icon: 'analytics-outline' },
    { number: 6, label: 'Result', icon: 'document-text-outline' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {steps.map((item, idx) => {
          const isActive = item.number === currentStep;
          const isCompleted = item.number < currentStep;

          return (
            <React.Fragment key={item.number}>
              <View style={styles.stepItem}>
                <View
                  style={[
                    styles.circle,
                    isCompleted && styles.circleCompleted,
                    isActive && styles.circleActive,
                  ]}
                >
                  {isCompleted ? (
                    <Ionicons name="checkmark" size={14} color={COLORS.white} />
                  ) : (
                    <Ionicons
                      name={item.icon}
                      size={14}
                      color={isActive ? COLORS.white : COLORS.textMuted}
                    />
                  )}
                </View>
                <Text
                  style={[
                    styles.label,
                    isActive && styles.labelActive,
                    isCompleted && styles.labelCompleted,
                  ]}
                >
                  {item.label}
                </Text>
              </View>

              {idx < steps.length - 1 && (
                <View
                  style={[
                    styles.line,
                    isCompleted && styles.lineCompleted,
                  ]}
                />
              )}
            </React.Fragment>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray200,
    paddingVertical: 10,
  },
  scrollContent: {
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.gray200,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  circleActive: {
    backgroundColor: COLORS.primary,
  },
  circleCompleted: {
    backgroundColor: '#16A34A',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  labelActive: {
    color: COLORS.primary,
    fontWeight: '900',
  },
  labelCompleted: {
    color: '#16A34A',
  },
  line: {
    width: 20,
    height: 2,
    backgroundColor: COLORS.gray200,
    marginHorizontal: 8,
  },
  lineCompleted: {
    backgroundColor: '#16A34A',
  },
});
