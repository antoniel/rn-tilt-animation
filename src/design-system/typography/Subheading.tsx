import React from "react"
import { Text, TextProps, StyleSheet } from "react-native"
import { colors, typography } from "../tokens"

type SubheadingProps = TextProps & {
  color?: keyof typeof colors.text | string
  weight?: keyof typeof typography.fontWeight
  align?: "left" | "center" | "right"
  numberOfLines?: number
}

export const Subheading: React.FC<SubheadingProps> = ({
  children,
  color = "primary",
  weight = "semibold",
  align = "left",
  numberOfLines,
  style,
  ...props
}) => {
  const textColor = color in colors.text ? colors.text[color as keyof typeof colors.text] : color

  return (
    <Text
      style={[
        styles.subheading,
        {
          color: textColor,
          fontWeight: typography.fontWeight[weight],
          textAlign: align,
        },
        style,
      ]}
      numberOfLines={numberOfLines}
      {...props}
    >
      {children}
    </Text>
  )
}

const styles = StyleSheet.create({
  subheading: {
    fontSize: typography.fontSize.lg,
    lineHeight: typography.fontSize.lg * typography.lineHeight.normal,
    letterSpacing: typography.letterSpacing.normal,
  },
})
