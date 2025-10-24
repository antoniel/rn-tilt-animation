import { NativeStackScreenProps } from "@react-navigation/native-stack"
import React from "react"
import { Button } from "react-native"
import { Heading, Stack, Text, colors } from "../../design-system"
import { HomeStackParamList } from "./HomeStackNavigator"

type Props = NativeStackScreenProps<HomeStackParamList, "Screen2">

export function Screen2({ navigation }: Props) {
  return (
    <Stack
      gap="lg"
      align="center"
      justify="center"
      style={{ flex: 1, backgroundColor: colors.background, padding: 20 }}
    >
      <Heading>Screen 2</Heading>
      <Text color="secondary" align="center">
        This is the second screen of the Home Stack
      </Text>
      <Button title="Go back to Screen 1" onPress={() => navigation.goBack()} />
    </Stack>
  )
}
