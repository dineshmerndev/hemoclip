import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider, MD3LightTheme } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import { ScreeningProvider } from './src/context/ScreeningContext';
import { COLORS } from './src/theme/theme';

import { SplashScreen } from './src/screens/SplashScreen';
import { LanguageScreen } from './src/screens/LanguageScreen';
import { SelectUserScreen } from './src/screens/SelectUserScreen';
import { AgeSelectionScreen } from './src/screens/AgeSelectionScreen';
import { PregnancyScreen } from './src/screens/PregnancyScreen';

// Multi-Step Screening Workflow
import { SymptomsScreen } from './src/screens/SymptomsScreen';        // Step 1: Symptoms
import { PalmCaptureScreen } from './src/screens/PalmCaptureScreen';    // Step 2: Palm Capture
import { NailCaptureScreen } from './src/screens/NailCaptureScreen';    // Step 3: Nail Capture
import { EyelidCaptureScreen } from './src/screens/EyelidCaptureScreen';// Step 4: Eyelid Capture (AI Target)
import { AnalysisScreen } from './src/screens/AnalysisScreen';        // Step 5: AI Analysis
import { ResultScreen } from './src/screens/ResultScreen';            // Step 6: Summary & AI Result

const Stack = createStackNavigator();

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: COLORS.primary,
    background: COLORS.background,
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <ScreeningProvider>
          <NavigationContainer>
            <StatusBar style="dark" backgroundColor={COLORS.white} />
            <Stack.Navigator
              initialRouteName="SplashScreen"
              screenOptions={{
                headerShown: false,
                cardStyle: { backgroundColor: COLORS.white },
                animationEnabled: true,
              }}
            >
              <Stack.Screen name="SplashScreen" component={SplashScreen} />
              <Stack.Screen name="LanguageScreen" component={LanguageScreen} />
              <Stack.Screen name="SelectUserScreen" component={SelectUserScreen} />
              <Stack.Screen name="AgeSelectionScreen" component={AgeSelectionScreen} />
              <Stack.Screen name="PregnancyScreen" component={PregnancyScreen} />
              
              {/* Multi-Step Screening Workflow */}
              <Stack.Screen name="SymptomsScreen" component={SymptomsScreen} />
              <Stack.Screen name="PalmCaptureScreen" component={PalmCaptureScreen} />
              <Stack.Screen name="NailCaptureScreen" component={NailCaptureScreen} />
              <Stack.Screen name="EyelidCaptureScreen" component={EyelidCaptureScreen} />
              <Stack.Screen name="AnalysisScreen" component={AnalysisScreen} />
              <Stack.Screen name="ResultScreen" component={ResultScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        </ScreeningProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
