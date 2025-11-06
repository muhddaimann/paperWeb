import * as React from "react";
import { View, ScrollView } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { useDesign } from "../../../contexts/designContext";
import { Button } from "../../../components/atom/button";
import { Plus, Check, Trash2, ArrowRight, Info } from "lucide-react-native";

export default function Blog() {
  const { colors } = useTheme();
  const { tokens } = useDesign();

  return (
    <ScrollView
      contentContainerStyle={{
        padding: tokens.spacing.lg,
        gap: tokens.spacing.lg,
        backgroundColor: colors.background,
      }}
    >
      <View style={{ gap: tokens.spacing.sm }}>
        <Text
          style={{
            color: colors.onBackground,
            fontSize: tokens.typography.sizes.xl,
            fontWeight: "700",
          }}
        >
          Contained
        </Text>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: tokens.spacing.xs,
          }}
        >
          <Button onPress={() => {}}>Primary</Button>
          <Button IconLeft={Plus} onPress={() => {}}>
            Add
          </Button>
          <Button IconRight={ArrowRight} onPress={() => {}}>
            Next
          </Button>
          <Button loading onPress={() => {}}>
            Loading
          </Button>
          <Button disabled onPress={() => {}}>
            Disabled
          </Button>
          <Button dense onPress={() => {}}>
            Dense
          </Button>
          <Button rounded="pill" onPress={() => {}}>
            Pill
          </Button>
          <Button fullWidth onPress={() => {}}>
            Full Width
          </Button>
        </View>
      </View>

      <View style={{ gap: tokens.spacing.sm }}>
        <Text
          style={{
            color: colors.onBackground,
            fontSize: tokens.typography.sizes.xl,
            fontWeight: "700",
          }}
        >
          Contained Tonal
        </Text>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: tokens.spacing.xs,
          }}
        >
          <Button mode="contained-tonal" onPress={() => {}}>
            Tonal
          </Button>
          <Button mode="contained-tonal" IconLeft={Info} onPress={() => {}}>
            Info
          </Button>
          <Button
            mode="contained-tonal"
            IconRight={ArrowRight}
            onPress={() => {}}
          >
            Proceed
          </Button>
          <Button mode="contained-tonal" loading onPress={() => {}}>
            Loading
          </Button>
          <Button mode="contained-tonal" disabled onPress={() => {}}>
            Disabled
          </Button>
        </View>
      </View>

      <View style={{ gap: tokens.spacing.sm }}>
        <Text
          style={{
            color: colors.onBackground,
            fontSize: tokens.typography.sizes.xl,
            fontWeight: "700",
          }}
        >
          Outlined
        </Text>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: tokens.spacing.xs,
          }}
        >
          <Button mode="outlined" onPress={() => {}}>
            Outlined
          </Button>
          <Button mode="outlined" IconLeft={Check} onPress={() => {}}>
            Approve
          </Button>
          <Button mode="outlined" IconRight={ArrowRight} onPress={() => {}}>
            Continue
          </Button>
          <Button mode="outlined" disabled onPress={() => {}}>
            Disabled
          </Button>
          <Button mode="outlined" dense onPress={() => {}}>
            Dense
          </Button>
        </View>
      </View>

      <View style={{ gap: tokens.spacing.sm }}>
        <Text
          style={{
            color: colors.onBackground,
            fontSize: tokens.typography.sizes.xl,
            fontWeight: "700",
          }}
        >
          Text
        </Text>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: tokens.spacing.xs,
          }}
        >
          <Button mode="text" onPress={() => {}}>
            Text
          </Button>
          <Button mode="text" IconLeft={Trash2} onPress={() => {}}>
            Remove
          </Button>
          <Button mode="text" IconRight={ArrowRight} onPress={() => {}}>
            Learn more
          </Button>
          <Button mode="text" disabled onPress={() => {}}>
            Disabled
          </Button>
        </View>
      </View>

      <View style={{ gap: tokens.spacing.sm }}>
        <Text
          style={{
            color: colors.onBackground,
            fontSize: tokens.typography.sizes.xl,
            fontWeight: "700",
          }}
        >
          Elevated
        </Text>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: tokens.spacing.xs,
          }}
        >
          <Button mode="elevated" onPress={() => {}}>
            Elevated
          </Button>
          <Button mode="elevated" IconLeft={Plus} onPress={() => {}}>
            Create
          </Button>
          <Button mode="elevated" IconRight={ArrowRight} onPress={() => {}}>
            Open
          </Button>
          <Button mode="elevated" disabled onPress={() => {}}>
            Disabled
          </Button>
        </View>
      </View>
    </ScrollView>
  );
}
