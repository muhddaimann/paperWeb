import React from "react";
import { View, useWindowDimensions } from "react-native";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useTheme } from "react-native-paper";
import { ThemeProvider } from "../contexts/themeContext";
import { DesignProvider } from "../contexts/designContext";
import { OverlayProvider } from "../contexts/overlayContext";
import { AlertDialog } from "../components/molecule/alert";
import { ConfirmDialog } from "../components/molecule/confirm";
import { ToastBar } from "../components/molecule/toast";
import { ModalSheet } from "../components/molecule/modal";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";

function AppShell() {
  const { colors } = useTheme();
  const { height } = useWindowDimensions();
  return (
    <View style={{ minHeight: height, backgroundColor: colors.background }}>
      <Stack screenOptions={{ headerShown: false }} />
    </View>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });
  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <DesignProvider>
          <OverlayProvider
            AlertUI={AlertDialog}
            ConfirmUI={ConfirmDialog}
            ToastUI={ToastBar}
            ModalUI={ModalSheet}
          >
            <AppShell />
          </OverlayProvider>
        </DesignProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
