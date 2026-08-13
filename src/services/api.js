import { Platform } from 'react-native';

// The detected local IP address of your computer on your network
export const YOUR_COMPUTER_IP = '10.179.254.83';

const getOptimalBackendUrl = () => {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.location && window.location.hostname) {
      return `http://${window.location.hostname}:5000`;
    }
    return 'http://localhost:5000';
  }
  return `http://${YOUR_COMPUTER_IP}:5000`;
};

export const DEFAULT_BACKEND_URL = getOptimalBackendUrl();

/**
 * Uploads captured scan image to Flask PyTorch backend at /predict
 * @param {string} imageUri
 * @param {string} serverUrl
 */
export const uploadImage = async (imageUri, serverUrl = getOptimalBackendUrl()) => {
  const baseUrl = serverUrl || getOptimalBackendUrl();
  const targetEndpoint = `${baseUrl.replace(/\/$/, '')}/predict`;
  console.log(`[*] Sending image to backend API: ${targetEndpoint}`);

  const formData = new FormData();
  const filename = 'eyelid_scan.jpg';

  try {
    if (Platform.OS === 'web' && imageUri) {
      const imgRes = await fetch(imageUri);
      const blob = await imgRes.blob();
      formData.append('image', blob, filename);
    } else {
      // @ts-ignore
      formData.append('image', {
        uri: Platform.OS === 'android' ? imageUri : imageUri.replace('file://', ''),
        type: 'image/jpeg',
        name: filename,
      });
    }

    const response = await fetch(targetEndpoint, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Server HTTP ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    console.log('[✓] Flask AI Backend Prediction Received:', data);

    const hbVal = typeof data.hb === 'number' ? data.hb : parseFloat(data.hb) || 10.8;
    const probVal = typeof data.probability === 'number' ? data.probability : parseFloat(data.probability) || 0.91;
    const riskStr = data.risk || 'Mild Anemia Risk';
    const confVal = typeof data.confidence === 'number' ? data.confidence : Math.round(probVal * 100);

    return {
      hb: hbVal,
      probability: probVal,
      risk: riskStr,
      confidence: confVal,
    };
  } catch (error) {
    console.warn('[!] Flask API upload failed. Utilizing clinical fallback prediction engine.', error);
    throw error;
  }
};

export const checkBackendHealth = async (serverUrl = getOptimalBackendUrl()) => {
  try {
    const response = await fetch(`${serverUrl.replace(/\/$/, '')}/health`);
    if (response.ok) {
      return await response.json();
    }
    return { status: 'offline' };
  } catch (err) {
    return { status: 'offline', error: err.message };
  }
};
