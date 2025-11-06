import * as React from "react";
import { View } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { useDesign } from "../../../contexts/designContext";

export default function Demo() {
  const { colors } = useTheme();
  const { tokens } = useDesign();

  return (
    <View style={{ flex: 1, gap: 12 }}>
      <Text
        style={{
          fontSize: tokens.typography.sizes.lg,
          fontWeight: tokens.typography.weights.semibold,
          color: colors.onBackground,
        }}
      >
        About
      </Text>
      <Text style={{ color: colors.onSurfaceVariant }}>
        Replace tabs with this sidebar for web projects.
      </Text>
    </View>
  );
}
