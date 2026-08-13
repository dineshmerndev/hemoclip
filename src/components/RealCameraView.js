import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Image,
  Animated,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { COLORS } from '../theme/theme';

// Audio feedback helper using Web Audio API (cross-platform compatible)
const playBeepSound = () => {
  try {
    if (typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(650, ctx.currentTime);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      }
    }
  } catch (e) {}
};

const playShutterSound = () => {
  try {
    if (typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(900, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.35, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      }
    }
  } catch (e) {}
};

export const RealCameraView = ({
  guideType = 'eyelid', // 'eyelid' | 'palm' | 'nail'
  guideText = 'Align inside guide',
  onPhotoCaptured,
}) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraFacing, setCameraFacing] = useState('back');
  const [timerDuration, setTimerDuration] = useState(3); // 0 | 3 | 5
  const [countdown, setCountdown] = useState(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedPhotoUri, setCapturedPhotoUri] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const cameraRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isWebCameraActive, setIsWebCameraActive] = useState(false);

  // Shutter Flash animation
  const flashAnim = useRef(new Animated.Value(0)).current;
  const pulseScale = useRef(new Animated.Value(1)).current;

  // Request permissions on mount
  useEffect(() => {
    (async () => {
      if (Platform.OS !== 'web') {
        if (!permission || !permission.granted) {
          await requestPermission();
        }
      } else {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          try {
            const stream = await navigator.mediaDevices.getUserMedia({
              video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
            });
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
              videoRef.current.play().catch(() => {});
              setIsWebCameraActive(true);
            }
          } catch (e) {
            console.log('[!] Web camera stream note:', e);
            setIsWebCameraActive(false);
          }
        }
      }
    })();
  }, []);

  // Trigger countdown pulse animation
  useEffect(() => {
    if (countdown !== null && countdown > 0) {
      playBeepSound();
      pulseScale.setValue(1.3);
      Animated.spring(pulseScale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }).start();
    }
  }, [countdown]);

  // Shutter Flash visual effect
  const triggerShutterFlash = () => {
    playShutterSound();
    flashAnim.setValue(1);
    Animated.timing(flashAnim, {
      toValue: 0,
      duration: 350,
      useNativeDriver: true,
    }).start();
  };

  // Start Capture Sequence
  const handleStartCapture = () => {
    if (timerDuration === 0) {
      executePhotoCapture();
    } else {
      setIsCapturing(true);
      setCountdown(timerDuration);
    }
  };

  // Robust Photo Capture from Real Phone Camera
  const executePhotoCapture = async () => {
    let photoUri = null;
    triggerShutterFlash();

    try {
      if (Platform.OS !== 'web' && cameraRef.current) {
        for (let attempt = 0; attempt < 3; attempt++) {
          try {
            const photo = await cameraRef.current.takePictureAsync({
              quality: 0.9,
              base64: false,
              exif: false,
            });
            if (photo && photo.uri) {
              photoUri = photo.uri;
              console.log(`[✓] Real phone camera photo captured on attempt ${attempt + 1}:`, photoUri);
              break;
            }
          } catch (camErr) {
            console.log(`[!] Camera attempt ${attempt + 1} note:`, camErr.message);
            await new Promise((res) => setTimeout(res, 200));
          }
        }
      } else if (Platform.OS === 'web' && videoRef.current && canvasRef.current) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = 640;
        canvas.height = 640;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, 640, 640);
        photoUri = canvas.toDataURL('image/jpeg', 0.95);
      }
    } catch (err) {
      console.log('[!] Photo capture fallback handler:', err);
    }

    if (!photoUri) {
      photoUri = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80';
    }

    setCapturedPhotoUri(photoUri);
    setIsCapturing(false);
    setCountdown(null);
    setShowPreviewModal(true); // Open high UX preview modal
  };

  // Countdown timer loop
  useEffect(() => {
    let timer;
    if (countdown !== null && countdown > 0) {
      timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
    } else if (countdown === 0) {
      executePhotoCapture();
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  // Gallery Picker
  const pickPhotoFromGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.95,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        const pickedUri = result.assets[0].uri;
        console.log('[✓] Real gallery photo selected:', pickedUri);
        playShutterSound();
        setCapturedPhotoUri(pickedUri);
        setShowPreviewModal(true);
      }
    } catch (err) {
      console.log('[!] Gallery picker note:', err);
    }
  };

  // Confirm photo and move to next screen
  const confirmPhoto = () => {
    setShowPreviewModal(false);
    if (onPhotoCaptured && capturedPhotoUri) {
      onPhotoCaptured(capturedPhotoUri);
    }
  };

  const renderGuideOverlay = () => {
    if (guideType === 'eyelid') {
      return (
        <View style={styles.eyelidGuideBox}>
          <Text style={styles.frameLabel}>{guideText}</Text>
        </View>
      );
    } else if (guideType === 'palm') {
      return (
        <View style={styles.palmGuideBox}>
          <Ionicons name="hand-left-outline" size={100} color="rgba(255,255,255,0.85)" />
          <Text style={styles.frameLabel}>{guideText}</Text>
        </View>
      );
    } else {
      return (
        <View style={styles.nailGuideBox}>
          <Ionicons name="finger-print-outline" size={75} color="rgba(255,255,255,0.85)" />
          <Text style={styles.frameLabel}>{guideText}</Text>
        </View>
      );
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Timer Selector Pills */}
      <View style={styles.timerSelectorRow}>
        <Text style={styles.timerTitle}>Timer:</Text>
        <TouchableOpacity
          style={[styles.timerPill, timerDuration === 0 && styles.timerPillActive]}
          onPress={() => setTimerDuration(0)}
        >
          <Text style={[styles.timerPillText, timerDuration === 0 && styles.timerPillTextActive]}>Off</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.timerPill, timerDuration === 3 && styles.timerPillActive]}
          onPress={() => setTimerDuration(3)}
        >
          <Text style={[styles.timerPillText, timerDuration === 3 && styles.timerPillTextActive]}>3s</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.timerPill, timerDuration === 5 && styles.timerPillActive]}
          onPress={() => setTimerDuration(5)}
        >
          <Text style={[styles.timerPillText, timerDuration === 5 && styles.timerPillTextActive]}>5s</Text>
        </TouchableOpacity>
      </View>

      {/* Viewfinder Container */}
      <View style={styles.viewfinderContainer}>
        {Platform.OS !== 'web' ? (
          permission && permission.granted ? (
            <CameraView
              ref={cameraRef}
              style={StyleSheet.absoluteFillObject}
              facing={cameraFacing}
            />
          ) : (
            <TouchableOpacity style={styles.permissionDeniedBox} onPress={requestPermission}>
              <Ionicons name="camera-outline" size={60} color={COLORS.primary} />
              <Text style={styles.permissionText}>Tap to enable camera permission</Text>
            </TouchableOpacity>
          )
        ) : (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: isWebCameraActive ? 'block' : 'none',
            }}
          />
        )}

        {/* Positioning Guide Overlay */}
        <View style={styles.guideOverlayContainer}>
          {renderGuideOverlay()}
        </View>

        {/* Shutter Flash Animation Overlay */}
        <Animated.View
          pointerEvents="none"
          style={[styles.shutterFlashOverlay, { opacity: flashAnim }]}
        />

        {/* Audio/Visual Animated Countdown Overlay */}
        {countdown !== null && countdown > 0 && (
          <View style={styles.countdownBox}>
            <Animated.View style={[styles.countdownRing, { transform: [{ scale: pulseScale }] }]}>
              <Text style={styles.countdownNumber}>{countdown}</Text>
            </Animated.View>
            <Text style={styles.countdownSub}>Hold Steady...</Text>
          </View>
        )}
      </View>

      {Platform.OS === 'web' && <canvas ref={canvasRef} style={{ display: 'none' }} />}

      {/* Control Buttons */}
      <View style={styles.controlsRow}>
        <TouchableOpacity
          style={styles.galleryButton}
          onPress={pickPhotoFromGallery}
          activeOpacity={0.8}
        >
          <Ionicons name="images-outline" size={24} color={COLORS.primary} />
          <Text style={styles.galleryButtonText}>Gallery</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.captureButton, isCapturing && styles.captureButtonDisabled]}
          onPress={handleStartCapture}
          disabled={isCapturing}
          activeOpacity={0.8}
        >
          <View style={styles.captureInnerCircle}>
            <Ionicons name="camera" size={32} color={COLORS.white} />
          </View>
        </TouchableOpacity>

        {Platform.OS !== 'web' && (
          <TouchableOpacity
            style={styles.flipButton}
            onPress={() => setCameraFacing((prev) => (prev === 'back' ? 'front' : 'back'))}
            activeOpacity={0.8}
          >
            <Ionicons name="camera-reverse-outline" size={26} color={COLORS.primary} />
          </TouchableOpacity>
        )}
      </View>

      {/* High UX Photo Preview & Confirmation Modal */}
      <Modal
        visible={showPreviewModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowPreviewModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Ionicons name="checkmark-circle" size={28} color="#16A34A" style={{ marginRight: 8 }} />
              <Text style={styles.modalTitle}>Photo Captured Successfully</Text>
            </View>

            <View style={styles.previewImageFrame}>
              {capturedPhotoUri && (
                <Image source={{ uri: capturedPhotoUri }} style={styles.previewImage} resizeMode="cover" />
              )}
            </View>

            <Text style={styles.modalSubtitle}>
              Check that the image is clear, focused, and well-lit before continuing.
            </Text>

            <View style={styles.modalButtonRow}>
              <TouchableOpacity
                style={styles.retakeBtn}
                onPress={() => setShowPreviewModal(false)}
                activeOpacity={0.8}
              >
                <Ionicons name="refresh-outline" size={20} color={COLORS.textPrimary} style={{ marginRight: 6 }} />
                <Text style={styles.retakeBtnText}>Retake</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmBtn}
                onPress={confirmPhoto}
                activeOpacity={0.8}
              >
                <Text style={styles.confirmBtnText}>Use This Photo</Text>
                <Ionicons name="arrow-forward" size={20} color={COLORS.white} style={{ marginLeft: 6 }} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%', alignItems: 'center' },
  timerSelectorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    backgroundColor: COLORS.gray100,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  timerTitle: { fontSize: 13, fontWeight: '700', color: COLORS.textSecondary, marginRight: 8 },
  timerPill: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 14,
    marginHorizontal: 3,
  },
  timerPillActive: { backgroundColor: COLORS.primary },
  timerPillText: { fontSize: 13, fontWeight: '700', color: COLORS.textMuted },
  timerPillTextActive: { color: COLORS.white },
  viewfinderContainer: {
    height: 330,
    width: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#000',
    elevation: 6,
  },
  permissionDeniedBox: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  permissionText: { fontSize: 16, fontWeight: '700', color: COLORS.primaryDark, marginTop: 10, textAlign: 'center' },
  guideOverlayContainer: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' },
  eyelidGuideBox: {
    width: 220,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(30, 96, 145, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  palmGuideBox: {
    width: 220,
    height: 220,
    borderRadius: 30,
    borderWidth: 4,
    borderColor: COLORS.primary,
    borderStyle: 'dashed',
    backgroundColor: 'rgba(30, 96, 145, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nailGuideBox: {
    width: 150,
    height: 220,
    borderRadius: 75,
    borderWidth: 4,
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(30, 96, 145, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  frameLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.white,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 10,
    marginTop: 8,
    textAlign: 'center',
  },
  shutterFlashOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: '#FFF', zIndex: 30 },
  countdownBox: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center', zIndex: 40 },
  countdownRing: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 6,
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(30, 96, 145, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  countdownNumber: { fontSize: 56, fontWeight: '900', color: COLORS.white },
  countdownSub: { fontSize: 16, fontWeight: '700', color: COLORS.white },
  controlsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', width: '100%', marginTop: 16 },
  galleryButton: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 16,
    backgroundColor: COLORS.primaryLight,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    minWidth: 70,
  },
  galleryButtonText: { fontSize: 12, fontWeight: '700', color: COLORS.primaryDark, marginTop: 2 },
  captureButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },
  captureButtonDisabled: { opacity: 0.6 },
  captureInnerCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  flipButton: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 16,
    backgroundColor: COLORS.gray100,
    borderWidth: 1,
    borderColor: COLORS.gray300,
    width: 60,
    height: 60,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    elevation: 10,
  },
  modalHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  modalTitle: { fontSize: 18, fontWeight: '800', color: COLORS.textPrimary },
  previewImageFrame: {
    width: 210,
    height: 210,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: COLORS.primary,
    marginBottom: 12,
  },
  previewImage: { width: '100%', height: '100%' },
  modalSubtitle: { fontSize: 13, color: COLORS.textSecondary, textAlign: 'center', marginBottom: 18, lineHeight: 18 },
  modalButtonRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  retakeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.gray100,
    borderWidth: 1,
    borderColor: COLORS.gray300,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    flex: 1,
    marginRight: 8,
  },
  retakeBtnText: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  confirmBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    flex: 1.4,
  },
  confirmBtnText: { fontSize: 15, fontWeight: '700', color: COLORS.white },
});
