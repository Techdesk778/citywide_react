import "@/global.css";
import { SpaceMono_400Regular } from "@expo-google-fonts/space-mono/400Regular";
import { SpaceMono_700Bold } from "@expo-google-fonts/space-mono/700Bold";
import { useFonts } from "@expo-google-fonts/space-mono/useFonts";
import { Roboto_400Regular } from "@expo-google-fonts/roboto/400Regular";
import { Roboto_500Medium } from "@expo-google-fonts/roboto/500Medium";
import { Roboto_700Bold } from "@expo-google-fonts/roboto/700Bold";
import { DefaultTheme, DarkTheme, Slot, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { Alert, useColorScheme, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import { store } from "@/core/store";
import { useAppDispatch } from "@/core/reduxHooks";
import { setMockUser } from "@/features/auth/redux/authSlice";
import { restoreKycSnapshot } from "@/features/kyc/redux/kycSlice";
import { loadPersistedKycSnapshot } from "@/features/kyc/services/kycPersistence";
import { SupportChatButton } from "@/shared/components/SupportChatButton";

void SplashScreen.preventAutoHideAsync();

export default function RootLayout(): React.JSX.Element {
  // API INTEGRATION: restore the authenticated session from secure storage.
  // Example:
  // const session = await secureSessionStore.get();
  // await apiClient.restoreSession(session);
  // use a protected-route layout to redirect unauthenticated users to /login.
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <RootLayoutContent />
      </SafeAreaProvider>
    </Provider>
  );
}

function RootLayoutContent(): React.JSX.Element {
  const colorScheme = useColorScheme();
  const dispatch = useAppDispatch();
  const [kycHydrated, setKycHydrated] = useState(false);

  const [fontsLoaded, fontError] = useFonts({
    SpaceMono_400Regular,
    SpaceMono_700Bold,
    Roboto_400Regular,
    Roboto_500Medium,
    Roboto_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      void SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  useEffect(() => {
    let active = true;
    const restoreKyc = async (): Promise<void> => {
      try {
        const snapshot = await loadPersistedKycSnapshot();
        if (active && snapshot) {
          dispatch(restoreKycSnapshot({
            status: snapshot.status,
            verification: snapshot.verification,
            homeAddress: snapshot.homeAddress,
          }));
          dispatch(setMockUser(snapshot.user));
        }
      } catch (error) {
        console.error('Unable to restore saved account verification.', error);
        Alert.alert(
          'Unable to restore verification',
          error instanceof Error ? error.message : 'Saved account data could not be loaded.',
        );
      } finally {
        if (active) setKycHydrated(true);
      }
    };

    void restoreKyc();
    return () => {
      active = false;
    };
  }, [dispatch]);

  if (fontError) {
    throw fontError;
  }

  if (!fontsLoaded || !kycHydrated) {
    return <></>;
  }

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <View style={{ flex: 1 }}>
        <Slot />
        <SupportChatButton />
      </View>
    </ThemeProvider>
  );
}
