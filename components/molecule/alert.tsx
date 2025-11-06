import React from "react";
import { View, Pressable, Platform } from "react-native";
import { Text, useTheme, Divider } from "react-native-paper";
import { Button } from "../atom/button";
import { useDesign } from "../../contexts/designContext";
import type { AlertOptions } from "../../contexts/overlayContext";

export function AlertDialog({
  visible,
  state,
  onDismiss,
}: {
  visible: boolean;
  state: AlertOptions | null;
  onDismiss: () => void;
}) {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  if (!visible || !state) return null;

  const radius = tokens.radii.lg;
  const elevation = tokens.elevation.level3;

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        inset: 0,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Pressable
        onPress={onDismiss}
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: colors.backdrop,
        }}
      />
      <View
        style={{
          width: "90%",
          maxWidth: tokens.sizes.container.sm,
          borderRadius: radius,
          backgroundColor: "transparent",
          ...Platform.select({
            ios: {
              shadowColor: colors.shadow,
              shadowOpacity: 0.18,
              shadowRadius: elevation * 2,
              shadowOffset: { width: 0, height: elevation },
            },
            android: { elevation },
            default: { elevation },
          }),
        }}
      >
        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: radius,
            overflow: "hidden",
          }}
        >
          {state.title ? (
            <View
              style={{
                paddingHorizontal: tokens.spacing.lg,
                paddingTop: tokens.spacing.lg,
                paddingBottom: tokens.spacing.xs,
              }}
            >
              <Text
                style={{
                  color: colors.onBackground,
                  fontSize: tokens.typography.sizes.lg,
                  fontWeight: tokens.typography.weights.bold,
                }}
              >
                {state.title}
              </Text>
            </View>
          ) : null}

          {state.message ? (
            <View
              style={{
                paddingHorizontal: tokens.spacing.lg,
                paddingBottom: tokens.spacing.lg,
              }}
            >
              <Text
                style={{
                  color: colors.onSurfaceVariant,
                  fontSize: tokens.typography.sizes.md,
                  fontWeight: tokens.typography.weights.reg,
                }}
              >
                {state.message}
              </Text>
            </View>
          ) : null}

          <Divider
            style={{ backgroundColor: colors.outlineVariant, opacity: 0.6 }}
          />

          <View
            style={{
              flexDirection: "row",
              justifyContent: "flex-end",
              gap: tokens.spacing.xs,
              paddingVertical: tokens.spacing.md,
              paddingHorizontal: tokens.spacing.lg,
            }}
          >
            <Button mode="contained" onPress={onDismiss} rounded="sm">
              OK
            </Button>
          </View>
        </View>
      </View>
    </View>
  );
}
