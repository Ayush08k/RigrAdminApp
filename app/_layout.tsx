import { useFonts } from 'expo-font';
import { DarkTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';
import '@/src/services/i18n'; // Initialize i18next
import { StatusBar } from 'expo-status-bar';
import { useAppStore } from '@/src/store';
import { CustomConfirmModal } from '@/src/components/CustomConfirmModal';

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
    <ThemeProvider value={DarkTheme}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#0F172A',
          },
          headerTintColor: '#F8FAFC',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: {
            backgroundColor: '#0B0F19',
          },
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
              backgroundColor: '#0F172A',
            },
            headerTintColor: '#F8FAFC',
          }} 
        />
        <Stack.Screen 
          name="kyc" 
          options={{ 
            title: 'Business Verification (KYC)',
            presentation: 'modal',
            headerBackTitle: 'Back'
          }} 
        />
        <Stack.Screen 
          name="teaser" 
          options={{ 
            title: 'RIGR Platform Overview',
            presentation: 'modal',
            headerBackTitle: 'Close'
          }} 
        />
        <Stack.Screen 
          name="admin" 
          options={{ 
            title: 'Operations Console',
            presentation: 'modal',
            headerBackTitle: 'Done'
          }} 
        />
        <Stack.Screen 
          name="quotes" 
          options={{ 
            title: 'Quotes & ROI Analytics',
            presentation: 'modal',
            headerBackTitle: 'Back'
          }} 
        />
        <Stack.Screen 
          name="spare-parts" 
          options={{ 
            title: 'Spare Parts & Manuals',
            presentation: 'modal',
            headerBackTitle: 'Back'
          }} 
        />
        <Stack.Screen 
          name="shared-transport" 
          options={{ 
            title: 'Shared Transport Trailers',
            presentation: 'modal',
            headerBackTitle: 'Back'
          }} 
        />
        <Stack.Screen 
          name="service-centres" 
          options={{ 
            title: 'Service Centres & Map',
            presentation: 'modal',
            headerBackTitle: 'Back'
          }} 
        />
        <Stack.Screen 
          name="lessons" 
          options={{ 
            title: 'Equipment Lessons & Perks',
            presentation: 'modal',
            headerBackTitle: 'Back'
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
  );
}
