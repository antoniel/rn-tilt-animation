import { createNativeStackNavigator } from "@react-navigation/native-stack"
import React from "react"
import { Screen1 } from "./Screen1"
import { Screen2 } from "./Screen2"

export type HomeStackParamList = {
  Screen1: undefined
  Screen2: undefined
}

const Stack = createNativeStackNavigator<HomeStackParamList>()

export function HomeStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        headerStyle: {
          backgroundColor: "#6200ee",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen name="Screen1" component={Screen1} options={{ title: "Screen 1" }} />
      <Stack.Screen name="Screen2" component={Screen2} options={{ title: "Screen 2" }} />
    </Stack.Navigator>
  )
}
