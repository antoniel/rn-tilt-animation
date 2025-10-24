import { NativeStackScreenProps } from "@react-navigation/native-stack"
import React from "react"
import { Button } from "react-native"
import { Heading, Stack, Text, colors } from "../../design-system"
import { HomeStackParamList } from "./HomeStackNavigator"

type Props = NativeStackScreenProps<HomeStackParamList, "Screen1">

export function Screen1({ navigation }: Props) {
  return (
    <Stack
      gap="lg"
      align="center"
      justify="center"
      style={{ flex: 1, backgroundColor: colors.background, padding: 20 }}
    >
      <Heading>Screen 1</Heading>
      <Text color="secondary" align="center">
        This is the first screen of the Home Stack
      </Text>
      <Button title="Go to Screen 2" onPress={() => navigation.navigate("Screen2")} />
    </Stack>
  )
}
