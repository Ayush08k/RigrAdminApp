import { useFonts } from 'expo-font';
import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { View } from 'react-native';
import 'react-native-reanimated';
import '@/src/services/i18n'; // Initialize i18next
import { StatusBar } from 'expo-status-bar';
import { useAppStore } from '@/src/store';
import { CustomConfirmModal } from '@/src/components/CustomConfirmModal';

const RIGRLightTheme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    background: '#F8FAFC',
    card: '#FFFFFF',
    text: '#0F172A',
    border: '#E2E8F0',
    primary: '#D97706',
  },
};

export {
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  anchor: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const { globalAlert, hideAlert } = useAppStore();

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <ThemeProvider value={RIGRLightTheme}>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: '#FFFFFF',
            },
            headerTintColor: '#0F172A',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            contentStyle: {
              backgroundColor: '#F8FAFC',
            },
            animation: 'fade_from_bottom',
            animationDuration: 280,
            gestureEnabled: true,
            gestureDirection: 'vertical',
          }}
        >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen 
          name="login" 
          options={{ 
            title: 'Owner Login',
            headerShown: false,
          }} 
        />
        <Stack.Screen 
          name="forgot-password" 
          options={{ 
            title: 'Reset Password',
            headerBackTitle: 'Login',
            headerStyle: {
              backgroundColor: '#FFFFFF',
            },
            headerTintColor: '#0F172A',
          }} 
        />
        <Stack.Screen 
          name="kyc" 
          options={{ 
            title: 'Business Verification (KYC)',
            headerBackTitle: 'Back',
            headerStyle: {
              backgroundColor: '#FFFFFF',
            },
            headerTintColor: '#0F172A',
          }} 
        />
        <Stack.Screen 
          name="teaser" 
          options={{ 
            title: 'RIGR Platform Overview',
            headerBackTitle: 'Close',
            headerStyle: {
              backgroundColor: '#FFFFFF',
            },
            headerTintColor: '#0F172A',
          }} 
        />
        <Stack.Screen 
          name="admin" 
          options={{ 
            title: 'Operations Console',
            headerShown: false,
          }} 
        />
        <Stack.Screen 
          name="quotes" 
          options={{ 
            title: 'Quotes & ROI Analytics',
            headerShown: false,
          }} 
        />
        <Stack.Screen 
          name="spare-parts" 
          options={{ 
            title: 'Spare Parts & Manuals',
            headerShown: false,
          }} 
        />
        <Stack.Screen 
          name="shared-transport" 
          options={{ 
            title: 'Shared Transport Trailers',
            headerShown: false,
          }} 
        />
        <Stack.Screen 
          name="service-centres" 
          options={{ 
            title: 'Service Centres & Map',
            headerShown: false,
          }} 
        />
        <Stack.Screen 
          name="lessons" 
          options={{ 
            title: 'Equipment Lessons & Perks',
            headerShown: false,
          }} 
        />
        <Stack.Screen 
          name="modal" 
          options={{ 
            presentation: 'transparentModal',
            animation: 'fade',
            headerShown: false,
            contentStyle: { backgroundColor: 'transparent' },
          }} 
        />
      </Stack>

      {/* Global Dark-Themed Alert & Confirmation Modal */}
      <CustomConfirmModal 
        visible={globalAlert.visible}
        title={globalAlert.title}
        message={globalAlert.message}
        type={globalAlert.type}
        confirmText={globalAlert.confirmText || 'OK'}
        showCancel={false}
        onConfirm={() => {
          const cb = globalAlert.onConfirm;
          hideAlert();
          if (cb) cb();
        }}
      />
      </ThemeProvider>
    </View>
  );
}
