import { EvilIcons } from "@react-native-vector-icons/evil-icons"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import React from "react"
import { colors, spacing } from "../design-system"
import { CartScreen } from "./cart/CartScreen"
import { FavouritesScreen } from "./favourites/FavouritesScreen"
import { HomeStackNavigator } from "./home/HomeStackNavigator"

export type TabParamList = {
  HomeTab: undefined
  Cart: undefined
  Favourites: undefined
}

const Tab = createBottomTabNavigator<TabParamList>()

export function TabNavigator() {
  return (
    <>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.text.secondary,
          tabBarStyle: {
            paddingBottom: spacing.xs,
            paddingTop: spacing.xs,
            height: 60,
          },
        }}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeStackNavigator}
          options={{
            title: "Home",
            headerShown: false,
            tabBarLabel: "Home",
            tabBarIcon: ({ color, size }) => <EvilIcons name="star" size={size} color={color} />,
          }}
        />
        <Tab.Screen
          name="Cart"
          component={CartScreen}
          options={{
            title: "Cart",
            tabBarLabel: "Cart",
            tabBarIcon: ({ color, size }) => <EvilIcons name="cart" size={size} color={color} />,
          }}
        />
        <Tab.Screen
          name="Favourites"
          component={FavouritesScreen}
          options={{
            title: "Favourites",
            tabBarLabel: "Favourites",
            tabBarIcon: ({ color, size }) => <EvilIcons name="heart" size={size} color={color} />,
          }}
        />
      </Tab.Navigator>
    </>
  )
}
