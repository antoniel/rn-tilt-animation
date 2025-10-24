import React from "react"
import { Heading, Stack, Text, colors } from "../../design-system"

export function CartScreen() {
  return (
    <Stack
      gap="lg"
      align="center"
      justify="center"
      style={{ flex: 1, backgroundColor: colors.background, padding: 20 }}
    >
      <Heading>Cart</Heading>
      <Text color="secondary" align="center">
        Your cart items appear here
      </Text>
    </Stack>
  )
}
