import React, { useEffect, useMemo, useRef } from "react";
import { View, Pressable, Animated, Platform } from "react-native";
import { useTheme, Text } from "react-native-paper";
import { useDesign } from "../../contexts/designContext";
import type { ToastOptions } from "../../contexts/overlayContext";

export function ToastBar({
  visible,
  state,
  onDismiss,
}: {
  visible: boolean;
  state: ToastOptions;
  onDismiss: () => void;
}) {
  const { colors } = useTheme();
  const { tokens } = useDesign();

  const { bg, fg } = useMemo(() => {
    const bg =
      state.variant === "info"
        ? colors.primary
        : state.variant === "success"
        ? colors.primaryContainer
        : state.variant === "warning"
        ? colors.secondary
        : state.variant === "error"
        ? colors.error
        : colors.inverseSurface ?? colors.surface;

    const fg =
      state.variant === "warning" ? "#1f1300" : colors.onPrimary ?? "#ffffff";
    return { bg, fg };
  }, [state.variant, colors]);

  const dist = tokens.spacing["3xl"];
  const durIn = tokens.motion.duration.normal;
  const durOut = tokens.motion.duration.fast;
  const easeIn = tokens.motion.easing.accel;
  const easeOut = tokens.motion.easing.decel;
  const elev = tokens.elevation.level3;

  const translateY = useRef(new Animated.Value(dist)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: 0,
          duration: durIn,
          easing: easeOut,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: durIn,
          easing: easeOut,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: dist,
          duration: durOut,
          easing: easeIn,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: durOut,
          easing: easeIn,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, dist, durIn, durOut, easeIn, easeOut, translateY, opacity]);

  useEffect(() => {
    if (!visible) return;
    const id = setTimeout(onDismiss, state.duration ?? 2500);
    return () => clearTimeout(id);
  }, [visible, state.duration, onDismiss]);

  if (!visible) return null;

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        paddingHorizontal: tokens.spacing.lg,
        paddingBottom: tokens.spacing["2xl"],
      }}
    >
      <Animated.View style={{ transform: [{ translateY }], opacity }}>
        <View
          style={{
            borderRadius: tokens.radii.lg,
            backgroundColor: "transparent",
            ...Platform.select({
              ios: {
                shadowColor: colors.shadow,
                shadowOpacity: 0.18,
                shadowRadius: elev * 2,
                shadowOffset: { width: 0, height: elev },
              },
              android: { elevation: elev },
              default: { elevation: elev },
            }),
          }}
        >
          <View
            style={{
              backgroundColor: bg,
              borderRadius: tokens.radii.lg,
              overflow: "hidden",
              paddingVertical: tokens.spacing.sm,
              paddingHorizontal: tokens.spacing.md,
              minHeight: tokens.sizes.touch.minHeight,
            }}
          >
            <Pressable
              onPress={onDismiss}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: tokens.spacing.sm,
              }}
            >
              <View style={{ flex: 1, paddingVertical: tokens.spacing.xs }}>
                <Text
                  style={{
                    color: fg,
                    fontSize: tokens.typography.sizes.md,
                    fontWeight: tokens.typography.weights.reg,
                  }}
                  numberOfLines={2}
                >
                  {state.message}
                </Text>
              </View>

              {state.actionLabel ? (
                <Pressable
                  onPress={() => {
                    state.onAction?.();
                    onDismiss();
                  }}
                  hitSlop={tokens.sizes.touch.hitSlop}
                  style={{
                    paddingHorizontal: tokens.spacing.xs,
                    paddingVertical: tokens.spacing.xs,
                  }}
                >
                  <Text
                    style={{
                      color: fg,
                      fontSize: tokens.typography.sizes.sm,
                      fontWeight: tokens.typography.weights.semibold,
                    }}
                  >
                    {state.actionLabel}
                  </Text>
                </Pressable>
              ) : null}
            </Pressable>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}
