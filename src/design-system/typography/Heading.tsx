import React from "react"
import { Text, TextProps, StyleSheet } from "react-native"
import { colors, typography } from "../tokens"

type HeadingProps = TextProps & {
  color?: keyof typeof colors.text | string
  weight?: keyof typeof typography.fontWeight
  align?: "left" | "center" | "right"
  numberOfLines?: number
}

export const Heading: React.FC<HeadingProps> = ({
  children,
  color = "primary",
  weight = "bold",
  align = "left",
  numberOfLines,
  style,
  ...props
}) => {
  const textColor = color in colors.text ? colors.text[color as keyof typeof colors.text] : color

  return (
    <Text
      style={[
        styles.heading,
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
  heading: {
    fontSize: typography.fontSize["2xl"],
    lineHeight: typography.fontSize["2xl"] * typography.lineHeight.tight,
    letterSpacing: typography.letterSpacing.tight,
  },
})
