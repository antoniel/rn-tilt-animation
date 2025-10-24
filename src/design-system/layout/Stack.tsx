import React from "react"
import { View, ViewProps, StyleSheet } from "react-native"
import { spacing } from "../tokens"

type StackDirection = "row" | "column"
type StackGap = keyof typeof spacing | number
type StackAlign = "flex-start" | "center" | "flex-end" | "stretch" | "baseline"
type StackJustify = "flex-start" | "center" | "flex-end" | "space-between" | "space-around" | "space-evenly"

type StackProps = ViewProps & {
  direction?: StackDirection
  gap?: StackGap
  align?: StackAlign
  justify?: StackJustify
  wrap?: boolean
}

export const Stack: React.FC<StackProps> = ({
  children,
  direction = "column",
  gap = "base",
  align = "stretch",
  justify = "flex-start",
  wrap = false,
  style,
  ...props
}) => {
  const gapValue = typeof gap === "number" ? gap : spacing[gap]

  return (
    <View
      style={[
        styles.stack,
        {
          flexDirection: direction,
          gap: gapValue,
          alignItems: align,
          justifyContent: justify,
          flexWrap: wrap ? "wrap" : "nowrap",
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
  stack: {
    display: "flex",
  },
})
