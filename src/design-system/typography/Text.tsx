import React from "react"
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from "react-native"
import { colors, typography } from "../tokens"

type TextVariant = "body" | "small" | "caption"

type TextProps = RNTextProps & {
  variant?: TextVariant
  color?: keyof typeof colors.text | string
  weight?: keyof typeof typography.fontWeight
  align?: "left" | "center" | "right"
  numberOfLines?: number
}

export const Text: React.FC<TextProps> = ({
  children,
  variant = "body",
  color = "primary",
  weight = "regular",
  align = "left",
  numberOfLines,
  style,
  ...props
}) => {
  const textColor = color in colors.text ? colors.text[color as keyof typeof colors.text] : color

  return (
    <RNText
      style={[
        styles[variant],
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
    </RNText>
  )
}

const styles = StyleSheet.create({
  body: {
    fontSize: typography.fontSize.base,
    lineHeight: typography.fontSize.base * typography.lineHeight.normal,
    letterSpacing: typography.letterSpacing.normal,
  },
  small: {
    fontSize: typography.fontSize.sm,
    lineHeight: typography.fontSize.sm * typography.lineHeight.normal,
    letterSpacing: typography.letterSpacing.normal,
  },
  caption: {
    fontSize: typography.fontSize.xs,
    lineHeight: typography.fontSize.xs * typography.lineHeight.normal,
    letterSpacing: typography.letterSpacing.wide,
  },
})
