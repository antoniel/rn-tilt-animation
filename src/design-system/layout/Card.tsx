import React from "react"
import { View, ViewProps, StyleSheet } from "react-native"
import { spacing, colors, borders, shadows } from "../tokens"

type CardPadding = keyof typeof spacing | number
type CardShadow = keyof typeof shadows

type CardProps = ViewProps & {
  padding?: CardPadding
  shadow?: CardShadow
  bg?: string
  borderRadius?: keyof typeof borders.radius | number
}

export const Card: React.FC<CardProps> = ({
  children,
  padding = "base",
  shadow = "md",
  bg = colors.background,
  borderRadius = "lg",
  style,
  ...props
}) => {
  const paddingValue = typeof padding === "number" ? padding : spacing[padding]
  const borderRadiusValue = typeof borderRadius === "number" ? borderRadius : borders.radius[borderRadius]

  return (
    <View
      style={[
        styles.card,
        shadows[shadow],
        {
          padding: paddingValue,
          backgroundColor: bg,
          borderRadius: borderRadiusValue,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
  },
})
