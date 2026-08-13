import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Image,
  Easing,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { StepProgressIndicator } from '../components/StepProgressIndicator';
import { COLORS } from '../theme/theme';
import { useScreening } from '../context/ScreeningContext';

export const AnalysisScreen = ({ navigation }) => {
  const { eyelidImage, calculateRiskWithModel, t } = useScreening();
  const [progress, setProgress] = useState(0);
  const [stepText, setStepText] = useState("Loading Eyelid Image for TFLite Model...");

  const scanLineAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Laser scanning animation loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanLineAnim, {
          toValue: 1,
          duration: 1400,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(scanLineAnim, {
          toValue: 0,
          duration: 1400,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Pulse animation loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.12,
          duration: 750,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 750,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Progress counter simulation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 40) {
          setStepText("Preprocessing Eyelid Image (224x224 Float32)...");
          return prev + 8;
        } else if (prev < 80) {
          setStepText("Running TensorFlow Lite Model (anemia_model.tflite)...");
          return prev + 8;
        } else if (prev < 95) {
          setStepText("Mapping Anemia Risk Class & Confidence Score...");
          return prev + 5;
        } else {
          clearInterval(interval);
          return 100;
        }
      });
    }, 100);

    // Requirement: ONLY the Eyelid image is sent to the TFLite model for prediction
    const runInference = async () => {
      await calculateRiskWithModel(eyelidImage);
      setTimeout(() => {
        navigation.replace('ResultScreen');
      }, 500);
    };

    runInference();

    return () => {
      clearInterval(interval);
    };
  }, []);

  const translateY = scanLineAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 210],
  });

  return (
    <ScreenWrapper>
      <StepProgressIndicator currentStep={5} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerBox}>
          <Animated.View style={[styles.pulseCircle, { transform: [{ scale: pulseAnim }] }]}>
            <Ionicons name="analytics" size={44} color={COLORS.primary} />
          </Animated.View>
          <Text style={styles.mainTitle}>{t.analysisTitle || "Analyzing blood health..."}</Text>
          <Text style={styles.subtitle}>{t.analysisSubtitle || "Running TensorFlow Lite Anemia Model on Eyelid Image"}</Text>
        </View>

        {/* Eyelid Image Scan Box (ONLY image sent to TFLite Model) */}
        <View style={styles.imageScanCard}>
          {eyelidImage ? (
            <Image
              source={{ uri: eyelidImage }}
              style={styles.scannedImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.fallbackBox}>
              <Ionicons name="eye-outline" size={60} color={COLORS.primary} />
            </View>
          )}

          <Animated.View
            style={[
              styles.laserLine,
              { transform: [{ translateY }] },
            ]}
          />
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressHeader}>
            <Text style={styles.stepText}>{stepText}</Text>
            <Text style={styles.percentText}>{progress}%</Text>
          </View>

          <View style={styles.progressBarTrack}>
            <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
          </View>

          <View style={styles.badgeRow}>
            <Ionicons name="hardware-chip-outline" size={16} color={COLORS.primary} style={{ marginRight: 6 }} />
            <Text style={styles.badgeText}>TensorFlow Lite Model (assets/anemia_model.tflite) Active</Text>
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 24,
    paddingVertical: 24,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexGrow: 1,
  },
  headerBox: {
    alignItems: 'center',
  },
  pulseCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primaryLight,
    borderWidth: 3,
    borderColor: COLORS.primaryBorder,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  imageScanCard: {
    width: 220,
    height: 220,
    borderRadius: 22,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 4,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.gray100,
    elevation: 8,
    marginVertical: 16,
  },
  scannedImage: {
    width: '100%',
    height: '100%',
  },
  fallbackBox: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
  },
  laserLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: '#00FF9D',
    shadowColor: '#00FF9D',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 8,
    elevation: 6,
  },
  progressContainer: {
    width: '100%',
    backgroundColor: COLORS.cardBg,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  stepText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  percentText: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },
  progressBarTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.gray200,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 5,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
});
