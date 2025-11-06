import React from "react";
import { View, Animated, Pressable, Platform } from "react-native";
import { useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useDesign } from "../../contexts/designContext";
import type { ModalOptions } from "../../contexts/overlayContext";

export function ModalSheet({
  visible,
  state,
  onDismiss,
}: {
  visible: boolean;
  state: ModalOptions | null;
  onDismiss: () => void;
}) {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const insets = useSafeAreaInsets();

  const canDismiss = state?.dismissible !== false;
  const translateY = React.useRef(new Animated.Value(0)).current;
  const opacity = React.useRef(new Animated.Value(0)).current;
  const [mounted, setMounted] = React.useState(visible);

  const durIn = tokens.motion.duration.normal;
  const durOut = tokens.motion.duration.normal;
  const easeOut = tokens.motion.easing.decel;
  const easeIn = tokens.motion.easing.accel;

  React.useEffect(() => {
    if (visible) {
      setMounted(true);
      translateY.setValue(tokens.spacing.lg * 2);
      opacity.setValue(0);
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
    } else if (mounted) {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: tokens.spacing.lg * 2,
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
      ]).start(({ finished }) => finished && setMounted(false));
    }
  }, [visible]);

  if (!mounted) return null;

  const radius = tokens.layout.radiusForSheets;
  const elev = tokens.elevation.level4;
  const gripW = tokens.spacing.lg * 2;
  const gripH = Math.max(2, Math.round(tokens.spacing.xxs / 2));

  return (
    <View
      pointerEvents="box-none"
      style={{ position: "absolute", inset: 0, justifyContent: "flex-end" }}
    >
      <Animated.View style={{ position: "absolute", inset: 0, opacity }}>
        <Pressable
          onPress={canDismiss ? onDismiss : undefined}
          style={{ flex: 1, backgroundColor: colors.backdrop }}
        />
      </Animated.View>

      <Animated.View style={{ transform: [{ translateY }] }}>
        <View
          style={{
            width: "100%",
            backgroundColor: "transparent",
            ...Platform.select({
              ios: {
                shadowColor: colors.shadow,
                shadowOpacity: tokens.opacity.focus,
                shadowRadius: elev * 2,
                shadowOffset: { width: 0, height: -elev },
              },
              android: { elevation: elev },
              default: { elevation: elev },
            }),
          }}
        >
          <View
            style={{
              backgroundColor: colors.surface,
              borderTopLeftRadius: radius,
              borderTopRightRadius: radius,
              overflow: "hidden",
              paddingBottom: insets.bottom + tokens.spacing.md,
            }}
          >
            <View
              style={{
                alignItems: "center",
                paddingTop: tokens.spacing.sm,
                paddingBottom: tokens.spacing.xs,
              }}
            >
              <View
                style={{
                  width: gripW,
                  height: gripH,
                  borderRadius: tokens.radii.pill,
                  backgroundColor: colors.outlineVariant,
                  opacity: tokens.opacity.hover,
                }}
              />
            </View>
            {state?.content}
          </View>
        </View>
      </Animated.View>
    </View>
  );
}
