
import { useEffect } from "react";
import { useColorScheme } from "react-native";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import Provider from "./Provider";

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from "expo-router";

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: "(onboarding)",
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [interLoaded, interError] = useFonts({
    Inter: require("@tamagui/font-inter/otf/Inter-Medium.otf"),
    InterBold: require("@tamagui/font-inter/otf/Inter-Bold.otf"),
    MochiyPopOne: require("@root_assets/fonts/MochiyPopOne-Regular.ttf"),
  });

  useEffect(() => {
    if (interLoaded || interError) {
      // Hide the splash screen after the fonts have loaded (or an error was returned) and the UI is ready.
      SplashScreen.hideAsync();
    }
  }, [interLoaded, interError]);

  if (!interLoaded && !interError) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <Provider>
      <ThemeProvider value={colorScheme === "light" ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen
            name="(onboarding)"
            options={{
              headerShown: false,
              animation: "slide_from_right",
            }}
          />

          <Stack.Screen
            name="(auth)"
            options={{
              headerShown: false,
              animation: "slide_from_right",
            }}
          />

          <Stack.Screen
            name="(tab)"
            options={{
              headerShown: false,
              animation: "slide_from_right",
            }}
          />

          <Stack.Screen
            name="(auction)"
            options={{
              headerShown: false,
              statusBarTranslucent: true,
              animation: "slide_from_bottom",
            }}
          />

          <Stack.Screen
            name="(tracking)"
            options={{
              headerShown: false,
              statusBarTranslucent: true,
              animation: "slide_from_bottom",
            }}
          />

          {/* <Stack.Screen
            name="(chat)"
            options={{
              headerShown: false,
              animation: "slide_from_right",
            }}
          /> */}

          <Stack.Screen
            name="modal"
            options={{
              title: "Tamagui + Expo",
              presentation: "modal",
              animation: "slide_from_right",
              gestureEnabled: true,
              gestureDirection: "horizontal",
            }}
          />
        </Stack>
      </ThemeProvider>
    </Provider>
  );
}
