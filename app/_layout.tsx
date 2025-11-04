import { Slot } from "expo-router";
import { useFonts, Raleway_400Regular, Raleway_500Medium, Raleway_200ExtraLight, Raleway_600SemiBold, Raleway_700Bold, Raleway_900Black } from '@expo-google-fonts/raleway';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import tw from "@/lib/tailwind";
import { Header } from "@/components/header";
import { useDeviceContext } from "twrnc";
import { Footer } from "@/components/footer";
import { View } from "react-native";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ClerkProvider } from '@clerk/clerk-expo';
import { tokenCache } from '@clerk/clerk-expo/token-cache';
import Toast from 'react-native-toast-message';


const client = new QueryClient({
  defaultOptions: {
    queries: {
      experimental_prefetchInRender: true,
      staleTime: 60 * 60 * 1000,
      gcTime: 60 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchIntervalInBackground: false
    }
  }
});

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useDeviceContext(tw);

  const [loaded, error] = useFonts({
    Raleway_900Black,
    Raleway_700Bold,
    Raleway_600SemiBold,
    Raleway_400Regular,
    Raleway_500Medium,
    Raleway_200ExtraLight
  })

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error])

  if (!loaded && !error) {
    return null;
  }

  return (
    <SafeAreaView style={tw`flex-1 bg-[#fff7ed]`}>
      <ClerkProvider
        tokenCache={tokenCache}
        publishableKey={process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY}
      >
        <Header />
        <View style={tw`flex-1 overflow-scroll landscape:mb-6 mb-4`}>
          <QueryClientProvider client={client}>
            <Slot />
          </QueryClientProvider>
        </View>
        <Footer />
      </ClerkProvider>
      <Toast />
    </SafeAreaView>
  );
}
