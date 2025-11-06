import * as React from "react";
import { View } from "react-native";
import { Slot } from "expo-router";
import type { Href } from "expo-router";
import { useTheme } from "react-native-paper";
import { Sidebar } from "../../components/shared/sidebar";
import { SidebarProvider } from "../../contexts/sidebarContext";
import { Home, Info, PanelLeftClose } from "lucide-react-native";

const items: { href: Href; label: string; Icon: any }[] = [
  { href: "/a", label: "Home", Icon: Home },
  { href: "/b", label: "About", Icon: Info },
];

export default function SidebarLayout() {
  const { colors } = useTheme();
  return (
    <SidebarProvider>
      <View
        style={{
          flex: 1,
          flexDirection: "row",
          backgroundColor: colors.background,
        }}
      >
        <Sidebar title="Paper Web" items={items} ToggleIcon={PanelLeftClose} />
        <View style={{ flex: 1, padding: 24 }}>
          <Slot />
        </View>
      </View>
    </SidebarProvider>
  );
}
