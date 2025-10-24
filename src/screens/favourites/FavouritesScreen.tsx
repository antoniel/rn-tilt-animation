import React from "react"
import { Heading, Stack, Text, colors } from "../../design-system"

export function FavouritesScreen() {
  return (
    <Stack
      gap="lg"
      align="center"
      justify="center"
      style={{ flex: 1, backgroundColor: colors.background, padding: 20 }}
    >
      <Heading>Favourites</Heading>
      <Text color="secondary" align="center">
        Your favourite items appear here
      </Text>
    </Stack>
  )
}
