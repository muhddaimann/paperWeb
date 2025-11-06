import * as React from "react";
import { View, Image, ScrollView, Pressable } from "react-native";
import { useTheme } from "react-native-paper";
import { Link } from "expo-router";
import { useDesign } from "../../../contexts/designContext";
import { useBlog } from "../../../hooks/useBlog";
import {
  H1,
  H2,
  Subtitle,
  Body,
  BodySmall,
  Caption,
  Overline,
} from "../../../components/atom/text";

function Chip({ label, fg, bg, px, py, radius }: { label: string; fg: string; bg: string; px: number; py: number; radius: number }) {
  return (
    <View style={{ backgroundColor: bg, paddingHorizontal: px, paddingVertical: py, borderRadius: radius }}>
      <Caption style={{ color: fg }}>{label}</Caption>
    </View>
  );
}

export default function Blog() {
  const { colors } = useTheme();
  const { tokens } = useDesign();
  const { featured, posts } = useBlog();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        contentContainerStyle={{
          padding: tokens.spacing.lg,
          gap: tokens.spacing.lg,
          maxWidth: tokens.sizes.container.max,
          alignSelf: "center",
          width: "100%",
        }}
      >
        <View style={{ gap: tokens.spacing.xs }}>
          <Overline muted style={{ color: colors.onSurfaceVariant }}>BLOG</Overline>
          <H1 style={{ color: colors.primary }}>Latest stories & guides</H1>
          <Subtitle style={{ color: colors.onSurfaceVariant }}>
            Practical tips for React Native, Paper, and design systems.
          </Subtitle>
        </View>

        <Link href={{ pathname: "/post/[id]", params: { id: featured.id } }} asChild>
          <Pressable
            style={{
              borderRadius: tokens.radii.lg,
              overflow: "hidden",
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.outlineVariant,
            }}
          >
            <Image
              source={{ uri: featured.cover }}
              style={{ width: "100%", height: tokens.spacing["3xl"] * 4 }}
              resizeMode="cover"
            />
            <View style={{ gap: tokens.spacing.md, padding: tokens.spacing.lg }}>
              <View style={{ flexDirection: "row", gap: tokens.spacing.xs, flexWrap: "wrap" }}>
                {featured.tags.map((t) => (
                  <Chip
                    key={t}
                    label={t}
                    fg={colors.onSurface}
                    bg={colors.outline + "22"}
                    px={tokens.spacing.xs}
                    py={tokens.spacing.xxs}
                    radius={tokens.radii.pill}
                  />
                ))}
              </View>
              <H2>{featured.title}</H2>
              <Body style={{ color: colors.onSurfaceVariant }}>{featured.excerpt}</Body>
              <View style={{ flexDirection: "row", gap: tokens.spacing.xs, alignItems: "center" }}>
                <BodySmall style={{ color: colors.onSurface, fontWeight: "600" }}>{featured.author}</BodySmall>
                <BodySmall style={{ color: colors.onSurfaceVariant }}>• {featured.date}</BodySmall>
              </View>
            </View>
          </Pressable>
        </Link>

        <View
          style={{
            height: 1,
            backgroundColor: colors.outlineVariant,
            opacity: 0.7,
            marginVertical: tokens.spacing.sm,
          }}
        />

        <View style={{ gap: tokens.spacing.md }}>
          {posts.map((p) => (
            <Link key={p.id} href={{ pathname: "/post/[id]", params: { id: p.id } }} asChild>
              <Pressable
                style={{
                  borderRadius: tokens.radii.lg,
                  overflow: "hidden",
                  backgroundColor: colors.surface,
                  borderWidth: 1,
                  borderColor: colors.outlineVariant,
                }}
              >
                <View style={{ flexDirection: "row", gap: tokens.spacing.md }}>
                  <Image
                    source={{ uri: p.cover }}
                    style={{
                      width: tokens.spacing["3xl"] * 3,
                      height: tokens.spacing["3xl"] * 3,
                    }}
                    resizeMode="cover"
                  />
                  <View
                    style={{
                      flex: 1,
                      paddingVertical: tokens.spacing.md,
                      paddingRight: tokens.spacing.md,
                      gap: tokens.spacing.sm,
                    }}
                  >
                    <View style={{ flexDirection: "row", gap: tokens.spacing.xs, flexWrap: "wrap" }}>
                      {p.tags.map((t) => (
                        <Chip
                          key={t}
                          label={t}
                          fg={colors.onSurface}
                          bg={colors.outline + "22"}
                          px={tokens.spacing.xs}
                          py={tokens.spacing.xxs}
                          radius={tokens.radii.pill}
                        />
                      ))}
                    </View>
                    <H2>{p.title}</H2>
                    <Body style={{ color: colors.onSurfaceVariant }}>{p.excerpt}</Body>
                    <View style={{ flexDirection: "row", gap: tokens.spacing.xs, alignItems: "center", marginTop: tokens.spacing.xs }}>
                      <BodySmall style={{ color: colors.onSurface, fontWeight: "600" }}>{p.author}</BodySmall>
                      <BodySmall style={{ color: colors.onSurfaceVariant }}>• {p.date}</BodySmall>
                    </View>
                  </View>
                </View>
              </Pressable>
            </Link>
          ))}
        </View>

        <View style={{ alignItems: "center", paddingVertical: tokens.spacing.lg }}>
          <Overline muted style={{ color: colors.onSurfaceVariant }}>End</Overline>
        </View>
      </ScrollView>
    </View>
  );
}
