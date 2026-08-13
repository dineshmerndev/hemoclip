import { useState, useEffect } from 'react';
import { loadAnemiaTfliteModel, runAnemiaModelInference } from '../services/tfliteService';

/**
 * Custom React Hook for TensorFlow Lite Anemia Model
 * Model Input: Float32 [1, 224, 224, 3] normalized by /255.0
 * Model Output: [1, 2] -> Index 0 = Anemic, Index 1 = Normal
 */
export const useTfliteModel = () => {
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const initModel = async () => {
      try {
        await loadAnemiaTfliteModel();
        if (isMounted) setIsModelLoaded(true);
      } catch (err) {
        if (isMounted) setError(err.message);
      }
    };

    initModel();
    return () => {
      isMounted = false;
    };
  }, []);

  const classifyImage = async (imageData) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const result = await runAnemiaModelInference(imageData);
      setIsAnalyzing(false);
      return result;
    } catch (err) {
      setIsAnalyzing(false);
      setError(err.message);
      throw err;
    }
  };

  return {
    isModelLoaded,
    isAnalyzing,
    error,
    classifyImage,
  };
};
