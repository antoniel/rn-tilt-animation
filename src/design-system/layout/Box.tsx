import React from "react"
import { View, ViewProps, StyleSheet } from "react-native"
import { spacing, colors, borders } from "../tokens"

type SpacingValue = keyof typeof spacing | number
type ColorValue = string

type BoxProps = ViewProps & {
  padding?: SpacingValue
  paddingX?: SpacingValue
  paddingY?: SpacingValue
  paddingTop?: SpacingValue
  paddingBottom?: SpacingValue
  paddingLeft?: SpacingValue
  paddingRight?: SpacingValue
  margin?: SpacingValue
  marginX?: SpacingValue
  marginY?: SpacingValue
  marginTop?: SpacingValue
  marginBottom?: SpacingValue
  marginLeft?: SpacingValue
  marginRight?: SpacingValue
  bg?: ColorValue
  borderRadius?: keyof typeof borders.radius | number
  borderWidth?: keyof typeof borders.width | number
  borderColor?: ColorValue
}

export const Box: React.FC<BoxProps> = ({
  children,
  padding,
  paddingX,
  paddingY,
  paddingTop,
  paddingBottom,
  paddingLeft,
  paddingRight,
  margin,
  marginX,
  marginY,
  marginTop,
  marginBottom,
  marginLeft,
  marginRight,
  bg,
  borderRadius,
  borderWidth,
  borderColor,
  style,
  ...props
}) => {
  const getSpacingValue = (value?: SpacingValue) => {
    if (value === undefined) return undefined
    return typeof value === "number" ? value : spacing[value]
  }

  const getBorderRadiusValue = (value?: keyof typeof borders.radius | number) => {
    if (value === undefined) return undefined
    return typeof value === "number" ? value : borders.radius[value]
  }

  const getBorderWidthValue = (value?: keyof typeof borders.width | number) => {
    if (value === undefined) return undefined
    return typeof value === "number" ? value : borders.width[value]
  }

  return (
    <View
      style={[
        styles.box,
        {
          padding: getSpacingValue(padding),
          paddingHorizontal: getSpacingValue(paddingX),
          paddingVertical: getSpacingValue(paddingY),
          paddingTop: getSpacingValue(paddingTop),
          paddingBottom: getSpacingValue(paddingBottom),
          paddingLeft: getSpacingValue(paddingLeft),
          paddingRight: getSpacingValue(paddingRight),
          margin: getSpacingValue(margin),
          marginHorizontal: getSpacingValue(marginX),
          marginVertical: getSpacingValue(marginY),
          marginTop: getSpacingValue(marginTop),
          marginBottom: getSpacingValue(marginBottom),
          marginLeft: getSpacingValue(marginLeft),
          marginRight: getSpacingValue(marginRight),
          backgroundColor: bg,
          borderRadius: getBorderRadiusValue(borderRadius),
          borderWidth: getBorderWidthValue(borderWidth),
          borderColor: borderColor,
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
  box: {},
})
