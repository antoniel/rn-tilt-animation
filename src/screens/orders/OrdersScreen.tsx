import React from "react"
import { Heading, Stack, Text, colors } from "../../design-system"

export function OrdersScreen() {
  return (
    <Stack
      gap="lg"
      align="center"
      justify="center"
      style={{ flex: 1, backgroundColor: colors.background, padding: 20 }}
    >
      <Heading>Orders</Heading>
      <Text color="secondary" align="center">
        Your orders appear here
      </Text>
    </Stack>
  )
}
