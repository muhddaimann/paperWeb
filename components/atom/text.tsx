import React from "react";
import { TextStyle } from "react-native";
import {
  useTheme,
  Text as PaperText,
  type TextProps as PaperTextProps,
} from "react-native-paper";
import { useDesign } from "../../contexts/designContext";

type Weight = "reg" | "med" | "semibold" | "bold";
type Align = "auto" | "left" | "right" | "center" | "justify";

type BaseProps = Omit<PaperTextProps<never>, "style"> & {
  color?: string;
  weight?: Weight;
  align?: Align;
  muted?: boolean;
  style?: TextStyle | TextStyle[];
};

function BaseText({
  children,
  color,
  weight = "reg",
  align = "left",
  muted = false,
  style,
  ...rest
}: BaseProps & { size: number }) {
  const { colors } = useTheme();
  const { tokens } = useDesign();

  const families: Record<Weight, string> = {
    reg: "Inter_400Regular",
    med: "Inter_500Medium",
    semibold: "Inter_600SemiBold",
    bold: "Inter_700Bold",
  };

  const fw: Record<Weight, "400" | "500" | "600" | "700"> = {
    reg: "400",
    med: "500",
    semibold: "600",
    bold: "700",
  };

  const opacity = muted
    ? tokens.typography.opacities.muted
    : tokens.typography.opacities.normal;

  return (
    <PaperText
      style={[
        {
          color: color ?? colors.onBackground,
          opacity,
          fontSize: rest.size,
          textAlign: align,
          fontFamily: families[weight],
          fontWeight: fw[weight],
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </PaperText>
  );
}

export function H1({ weight = "bold", ...props }: BaseProps) {
  const { tokens } = useDesign();
  return (
    <BaseText
      size={tokens.typography.sizes["3xl"]}
      weight={weight}
      {...props}
    />
  );
}

export function H2({ weight = "bold", ...props }: BaseProps) {
  const { tokens } = useDesign();
  return (
    <BaseText
      size={tokens.typography.sizes["2xl"]}
      weight={weight}
      {...props}
    />
  );
}

export function H3({ weight = "bold", ...props }: BaseProps) {
  const { tokens } = useDesign();
  return (
    <BaseText size={tokens.typography.sizes.xl} weight={weight} {...props} />
  );
}

export function Subtitle({ weight = "semibold", ...props }: BaseProps) {
  const { tokens } = useDesign();
  return (
    <BaseText size={tokens.typography.sizes.lg} weight={weight} {...props} />
  );
}

export function Body({ weight = "reg", ...props }: BaseProps) {
  const { tokens } = useDesign();
  return (
    <BaseText size={tokens.typography.sizes.md} weight={weight} {...props} />
  );
}

export function BodySmall({ weight = "reg", ...props }: BaseProps) {
  const { tokens } = useDesign();
  return (
    <BaseText size={tokens.typography.sizes.sm} weight={weight} {...props} />
  );
}

export function Caption(props: BaseProps) {
  const { tokens } = useDesign();
  return <BaseText size={tokens.typography.sizes.xs} muted {...props} />;
}

export function Overline({ weight = "med", ...props }: BaseProps) {
  const { tokens } = useDesign();
  return (
    <BaseText
      size={tokens.typography.sizes.xs}
      weight={weight}
      muted
      {...props}
    />
  );
}
