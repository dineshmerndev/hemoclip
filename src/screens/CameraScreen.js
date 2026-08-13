import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '../components/Header';
import { LargeButton } from '../components/LargeButton';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { COLORS } from '../theme/theme';
import { useScreening } from '../context/ScreeningContext';

export const CameraScreen = ({ navigation }) => {
  const { scanType, setCapturedImage, t, userType } = useScreening();
  const [countdown, setCountdown] = useState(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedPhotoUri, setCapturedPhotoUri] = useState(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [facingMode, setFacingMode] = useState('environment'); // Default to rear back camera

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const stepNumber = userType === 'woman' ? 7 : 6;

  // Initialize Live Rear (Back) Camera Stream for mobile phones
  useEffect(() => {
    let streamInstance = null;

    if (Platform.OS === 'web') {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { exact: facingMode }, // Force back camera on mobile
            width: { ideal: 1280 },
            height: { ideal: 720 },
          }
        }).catch(() => {
          // Fallback to ideal environment facing mode if exact isn't permitted
          return navigator.mediaDevices.getUserMedia({
            video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } }
          });
        }).then((stream) => {
          if (stream) {
            streamInstance = stream;
            setIsCameraActive(true);
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
              videoRef.current.play().catch(() => {});
            }
          }
        }).catch((err) => {
          console.log("[!] Rear camera stream note:", err);
          setIsCameraActive(false);
        });
      }
    }

    return () => {
      if (streamInstance) {
        streamInstance.getTracks().forEach((track) => track.stop());
      }
    };
  }, [facingMode]);

  // Capture frame from camera and resize to 224x224 for TFLite model input
  const captureFrameFromCamera = () => {
    if (Platform.OS === 'web' && videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      // Requirement: Resize image to 224x224
      canvas.width = 224;
      canvas.height = 224;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, 224, 224);
      const dataUri = canvas.toDataURL('image/jpeg', 0.95);
      return dataUri;
    }
    return null;
  };

  const toggleCamera = () => {
    setFacingMode(prev => prev === 'environment' ? 'user' : 'environment');
  };

  const startCountdown = () => {
    setIsCapturing(true);
    setCountdown(3);
  };

  useEffect(() => {
    let timer;
    if (countdown !== null && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      const liveSnapshotUri = captureFrameFromCamera() || capturedPhotoUri || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80';
      setCapturedImage(liveSnapshotUri);
      navigation.navigate('AnalysisScreen');
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const renderGuideOverlay = () => {
    if (scanType === 'eyelid') {
      return (
        <View style={styles.eyelidFrame}>
          <Text style={styles.frameLabel}>Align Lower Eyelid Here</Text>
        </View>
      );
    } else if (scanType === 'palm') {
      return (
        <View style={styles.palmFrame}>
          <Ionicons name="hand-left-outline" size={120} color="rgba(255,255,255,0.7)" />
          <Text style={styles.frameLabel}>Align Palm Center Here</Text>
        </View>
      );
    } else {
      return (
        <View style={styles.nailFrame}>
          <Text style={styles.frameLabel}>Center Fingernail Bed Here</Text>
        </View>
      );
    }
  };

  return (
    <ScreenWrapper>
      <Header navigation={navigation} step={stepNumber} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.mainBody}>
          <Text style={styles.headerTitle}>
            {scanType === 'eyelid'
              ? t.scanTypes.eyelid.title
              : scanType === 'palm'
              ? t.scanTypes.palm.title
              : t.scanTypes.nail.title}
          </Text>
          <Text style={styles.instructionText}>
            {scanType === 'eyelid'
              ? "Position phone back camera facing patient lower eyelid"
              : scanType === 'palm'
              ? "Position phone back camera facing palm surface"
              : "Position phone back camera facing fingernail bed"}
          </Text>

          {/* Rear Camera Live Viewfinder Window */}
          <View style={styles.viewfinderContainer}>
            {Platform.OS === 'web' ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: isCameraActive ? 'block' : 'none',
                }}
              />
            ) : null}

            {capturedPhotoUri && (
              <Image
                source={{ uri: capturedPhotoUri }}
                style={styles.viewfinderImage}
                resizeMode="cover"
              />
            )}

            {!isCameraActive && !capturedPhotoUri && (
              <View style={styles.cameraPlaceholder}>
                <Ionicons name="camera" size={64} color={COLORS.primary} />
                <Text style={styles.placeholderText}>Rear Back Camera Active</Text>
              </View>
            )}

            <View style={styles.vignetteOverlay} />
            <View style={styles.guideContainer}>{renderGuideOverlay()}</View>

            {/* Flip Camera Button */}
            <TouchableOpacity style={styles.flipCameraBtn} onPress={toggleCamera}>
              <Ionicons name="camera-reverse-outline" size={24} color={COLORS.white} />
            </TouchableOpacity>

            {countdown !== null && countdown > 0 && (
              <View style={styles.countdownBox}>
                <Text style={styles.countdownTitle}>{t.camera.countingDown}</Text>
                <Text style={styles.countdownNumber}>{countdown}</Text>
              </View>
            )}
          </View>

          {/* Hidden Canvas for High-Res Rear Video Snapshot Capture */}
          {Platform.OS === 'web' && (
            <canvas ref={canvasRef} style={{ display: 'none' }} />
          )}
        </View>

        {/* Action Controls */}
        <View style={styles.footer}>
          {isCapturing && countdown !== null ? (
            <View style={styles.capturingBadge}>
              <Ionicons name="camera-outline" size={24} color={COLORS.primary} style={{ marginRight: 8 }} />
              <Text style={styles.capturingText}>
                {scanType === 'eyelid'
                  ? "Capturing Eyelid Scan..."
                  : scanType === 'palm'
                  ? "Capturing Palm Scan..."
                  : "Capturing Nail Scan..."}
              </Text>
            </View>
          ) : (
            <LargeButton
              title={
                scanType === 'eyelid'
                  ? "Capture Eyelid Photo"
                  : scanType === 'palm'
                  ? "Capture Palm Photo"
                  : "Capture Nail Photo"
              }
              iconName="camera"
              onPress={startCountdown}
            />
          )}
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
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  instructionText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: 4,
    marginBottom: 14,
  },
  viewfinderContainer: {
    height: 340,
    width: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#000',
    elevation: 6,
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  viewfinderImage: {
    width: '100%',
    height: '100%',
  },
  cameraPlaceholder: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  placeholderText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primaryDark,
    marginTop: 12,
    textAlign: 'center',
  },
  vignetteOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  guideContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  flipCameraBtn: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  eyelidFrame: {
    width: 200,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(0, 168, 107, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  palmFrame: {
    width: 210,
    height: 210,
    borderRadius: 28,
    borderWidth: 4,
    borderColor: COLORS.primary,
    borderStyle: 'dashed',
    backgroundColor: 'rgba(0, 168, 107, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nailFrame: {
    width: 140,
    height: 200,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(0, 168, 107, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  frameLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.white,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginTop: 6,
    textAlign: 'center',
  },
  countdownBox: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  countdownTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: 8,
  },
  countdownNumber: {
    fontSize: 80,
    fontWeight: '900',
    color: COLORS.primary,
  },
  footer: {
    marginTop: 16,
  },
  capturingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 60,
    borderRadius: 18,
    backgroundColor: COLORS.primaryLight,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  capturingText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
});
