import * as React from "react";
import { View, Pressable } from "react-native";
import { Link, usePathname } from "expo-router";
import type { Href } from "expo-router";
import { useTheme, Text } from "react-native-paper";
import { useSidebar } from "../../hooks/useSidebar";
import { useDesign } from "../../contexts/designContext";
import { useThemeToggle } from "../../contexts/themeContext";
import { Sun, Moon } from "lucide-react-native";

type Item = {
  href: Href;
  label: string;
  Icon: React.ComponentType<{ color?: string; size?: number }>;
};

function normalize(p: string) {
  return p.endsWith("/") && p.length > 1 ? p.slice(0, -1) : p;
}

function NavItem({
  href,
  label,
  Icon,
  collapsed,
}: Item & { collapsed: boolean }) {
  const pathname = normalize(usePathname());
  const hrefStr = normalize(typeof href === "string" ? href : String(href));
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const active = pathname === hrefStr || pathname.startsWith(hrefStr + "/");
  const bg = active ? colors.primary : "transparent";
  const fg = active ? colors.onPrimary : colors.onSurfaceVariant;

  return (
    <Link href={href} asChild>
      <Pressable
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: collapsed ? 0 : tokens.spacing.xs,
          paddingVertical: tokens.spacing.sm,
          paddingHorizontal: collapsed ? tokens.spacing.sm : tokens.spacing.md,
          borderRadius: tokens.radii.md,
          backgroundColor: bg,
          justifyContent: collapsed ? "center" : "flex-start",
          minHeight: tokens.sizes.touch.minHeight,
        }}
      >
        <Icon color={fg} size={tokens.sizes.icon.md} />
        {!collapsed ? (
          <Text
            style={{
              fontSize: tokens.typography.sizes.md,
              fontWeight: tokens.typography.weights.semibold,
              color: fg,
            }}
          >
            {label}
          </Text>
        ) : null}
      </Pressable>
    </Link>
  );
}

export function Sidebar({
  title,
  items,
  ToggleIcon,
}: {
  title: string;
  items: Item[];
  ToggleIcon: React.ComponentType<{ color?: string; size?: number }>;
}) {
  const { colors } = useTheme();
  const { isCollapsed, toggle } = useSidebar();
  const { tokens } = useDesign();
  const { isDark, toggle: toggleTheme } = useThemeToggle();

  const collapsedWidth = tokens.sizes.icon.lg + tokens.spacing.lg * 2;
  const expandedWidth = tokens.spacing.md * 15;

  const ThemeIcon = isDark ? Sun : Moon;
  const themeLabel = isDark ? "Light mode" : "Dark mode";

  return (
    <View
      style={{
        width: isCollapsed ? collapsedWidth : expandedWidth,
        padding: tokens.spacing.md,
        gap: tokens.spacing.sm,
        borderRightWidth: 1,
        borderRightColor: colors.outlineVariant,
        backgroundColor: colors.surface,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: isCollapsed ? "center" : "space-between",
          marginBottom: tokens.spacing.xs,
        }}
      >
        {!isCollapsed ? (
          <Text
            style={{
              color: colors.onSurface,
              fontSize: tokens.typography.sizes.md,
              fontWeight: tokens.typography.weights.semibold,
            }}
          >
            {title}
          </Text>
        ) : null}

        <Pressable
          onPress={toggle}
          style={{
            width: tokens.sizes.touch.minHeight,
            height: tokens.sizes.touch.minHeight,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: tokens.radii.sm,
          }}
        >
          <ToggleIcon
            color={colors.onSurfaceVariant}
            size={tokens.sizes.icon.md}
          />
        </Pressable>
      </View>

      <View style={{ gap: tokens.spacing.xs, flexGrow: 1 }}>
        {items.map((it) => (
          <NavItem key={`${it.href}`} {...it} collapsed={isCollapsed} />
        ))}
      </View>

      <Pressable
        onPress={toggleTheme}
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: isCollapsed ? 0 : tokens.spacing.xs,
          paddingVertical: tokens.spacing.sm,
          paddingHorizontal: isCollapsed
            ? tokens.spacing.sm
            : tokens.spacing.md,
          borderRadius: tokens.radii.md,
          minHeight: tokens.sizes.touch.minHeight,
          backgroundColor: colors.outline + "22",
          justifyContent: isCollapsed ? "center" : "flex-start",
        }}
      >
        <ThemeIcon
          color={colors.onSurfaceVariant}
          size={tokens.sizes.icon.md}
        />
        {!isCollapsed ? (
          <Text
            style={{
              color: colors.onSurface,
              fontSize: tokens.typography.sizes.md,
              fontWeight: tokens.typography.weights.med,
            }}
          >
            {themeLabel}
          </Text>
        ) : null}
      </Pressable>
    </View>
  );
}
