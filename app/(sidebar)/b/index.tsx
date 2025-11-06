import * as React from "react";
import { View, ScrollView } from "react-native";
import { useTheme, Text } from "react-native-paper";
import { useDesign } from "../../../contexts/designContext";
import { useOverlay } from "../../../hooks/useOverlay";
import { Button } from "../../../components/atom/button";

export default function Demo() {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const overlay = useOverlay();

  const H = ({ children }: { children: React.ReactNode }) => (
    <Text
      style={{
        color: colors.onBackground,
        fontSize: tokens.typography.sizes.xl,
        fontWeight: tokens.typography.weights.bold,
      }}
    >
      {children}
    </Text>
  );

  return (
    <ScrollView
      contentContainerStyle={{
        padding: tokens.spacing.lg,
        gap: tokens.spacing.lg,
        backgroundColor: colors.background,
      }}
    >
      <View style={{ gap: tokens.spacing.sm }}>
        <H>Alert</H>
        <Button
          mode="contained"
          onPress={() =>
            overlay.alert({
              title: "Heads up",
              message: "This is a simple alert using your custom UI.",
            })
          }
        >
          Show Alert
        </Button>
      </View>

      <View style={{ gap: tokens.spacing.sm }}>
        <H>Confirm</H>
        <View style={{ flexDirection: "row", gap: tokens.spacing.xs }}>
          <Button
            mode="contained"
            onPress={async () => {
              const ok = await overlay.confirm({
                title: "Proceed?",
                message: "Do you want to continue this action?",
              });
              overlay.toast({
                message: ok ? "Confirmed" : "Cancelled",
                variant: ok ? "success" : "warning",
              });
            }}
          >
            Show Confirm
          </Button>

          <Button
            mode="contained-tonal"
            onPress={async () => {
              const ok = await overlay.confirm({
                title: "Delete item?",
                message: "This cannot be undone.",
                variant: "error",
              });
              overlay.toast({
                message: ok ? "Deleted" : "Safe",
                variant: ok ? "error" : "info",
              });
            }}
          >
            Destructive Confirm
          </Button>
        </View>
      </View>

      <View style={{ gap: tokens.spacing.sm }}>
        <H>Toast</H>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: tokens.spacing.xs,
          }}
        >
          <Button
            mode="contained"
            onPress={() =>
              overlay.toast({ message: "Information toast", variant: "info" })
            }
          >
            Info
          </Button>
          <Button
            mode="contained"
            onPress={() =>
              overlay.toast({ message: "Success toast", variant: "success" })
            }
          >
            Success
          </Button>
          <Button
            mode="contained"
            onPress={() =>
              overlay.toast({ message: "Warning toast", variant: "warning" })
            }
          >
            Warning
          </Button>
          <Button
            mode="contained"
            onPress={() =>
              overlay.toast({ message: "Error toast", variant: "error" })
            }
          >
            Error
          </Button>
          <Button
            mode="contained-tonal"
            onPress={() =>
              overlay.toast({
                message: "With action",
                variant: "info",
                actionLabel: "Undo",
                onAction: () =>
                  overlay.toast({ message: "Undone", variant: "success" }),
                duration: 4000,
              })
            }
          >
            With Action
          </Button>
        </View>
      </View>

      <View style={{ gap: tokens.spacing.sm }}>
        <H>Modal Sheet</H>
        <Button
          mode="contained"
          onPress={() =>
            overlay.modal({
              dismissible: true,
              content: (
                <View
                  style={{
                    paddingHorizontal: tokens.spacing.lg,
                    paddingTop: tokens.spacing.md,
                    gap: tokens.spacing.sm,
                  }}
                >
                  <Text
                    style={{
                      color: colors.onSurface,
                      fontSize: tokens.typography.sizes.lg,
                      fontWeight: tokens.typography.weights.bold,
                    }}
                  >
                    Hello from Modal
                  </Text>
                  <Text
                    style={{
                      color: colors.onSurfaceVariant,
                      fontSize: tokens.typography.sizes.md,
                      fontWeight: tokens.typography.weights.reg,
                    }}
                  >
                    This content is rendered inside your bottom sheet.
                  </Text>
                  <View style={{ height: tokens.spacing.sm }} />
                  <Button mode="contained" onPress={overlay.dismissModal}>
                    Close
                  </Button>
                </View>
              ),
            })
          }
        >
          Open Modal
        </Button>
      </View>
    </ScrollView>
  );
}
