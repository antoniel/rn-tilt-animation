import { EvilIcons } from "@react-native-vector-icons/evil-icons"
import {
  createDrawerNavigator,
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItemList,
  DrawerNavigationProp,
  useDrawerProgress,
} from "@react-navigation/drawer"
import { DrawerActions, NavigationContainer, useNavigation } from "@react-navigation/native"
import { StatusBar } from "expo-status-bar"
import React from "react"
import { Pressable, StyleSheet, useWindowDimensions, View } from "react-native"
import "react-native-gesture-handler"
import Animated, { interpolate, useAnimatedStyle } from "react-native-reanimated"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { borders, colors, Heading, spacing, Stack } from "./src/design-system"
import { TabNavigator } from "./src/screens/TabNavigator"
import { OrdersScreen } from "./src/screens/orders/OrdersScreen"

export type DrawerParamList = {
  MainTabs: undefined
  Orders: undefined
}

const Drawer = createDrawerNavigator<DrawerParamList>()

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="MainTabs"
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenLayout={({ children }) => <DrawerLayout>{children}</DrawerLayout>}
        screenOptions={{
          drawerPosition: "left",
          drawerType: "back",
          headerShown: false,
          overlayColor: "transparent",
          drawerStyle: {
            width: "50%",
          },
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: colors.text.inverse,
          headerTitleStyle: {
            fontWeight: "bold",
          },
          drawerActiveTintColor: colors.text.inverse,
          drawerInactiveTintColor: colors.text.muted,
          drawerActiveBackgroundColor: "rgba(98, 0, 238, 0.2)",
          drawerItemStyle: {
            borderRadius: borders.radius.md,
            marginVertical: spacing.xs,
          },
          drawerLabelStyle: {
            fontSize: 16,
            fontWeight: "600",
          },
        }}
      >
        <Drawer.Screen name="MainTabs" options={{ drawerLabel: "Start" }}>
          {() => <TabNavigator />}
        </Drawer.Screen>
        <Drawer.Screen name="Orders" options={{ title: "Orders", drawerLabel: "Orders" }}>
          {() => <OrdersScreen />}
        </Drawer.Screen>
      </Drawer.Navigator>
      <StatusBar style="dark" />
    </NavigationContainer>
  )
}

export const DrawerLayout = ({ children }: { children: React.ReactNode }) => {
  const progress = useDrawerProgress()

  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>()
  const safeAreaInsets = useSafeAreaInsets()
  const { height } = useWindowDimensions()

  const animatedTiltStyle = useAnimatedStyle(() => {
    const TILT_ANGLE_DEGREES = 10
    const TILT_ANGLE_RADIANS = (TILT_ANGLE_DEGREES * Math.PI) / 180
    const rotateZ = interpolate(progress.value, [0, 1], [0, -TILT_ANGLE_DEGREES])

    const horizontalDisplacement = (height / 2) * Math.sin(TILT_ANGLE_RADIANS)
    const marginLeft = interpolate(progress.value, [0, 1], [0, horizontalDisplacement])

    const borderRadius = interpolate(progress.value, [0, 1], [0, borders.radius["2xl"]])
    const marginTop = interpolate(progress.value, [0, 1], [0, spacing["3xl"] - 14])

    return {
      transform: [{ rotateZ: `${rotateZ}deg` }],
      marginLeft,
      marginTop,
      borderRadius,
    }
  })

  const openDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer())
  }

  const animatedSafeAreaInsets = useAnimatedStyle(() => {
    return {
      top: interpolate(progress.value, [0, 1], [0, safeAreaInsets.top]),
    }
  })

  return (
    <>
      <Animated.View
        style={[
          animatedSafeAreaInsets,
          {
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: colors.backgroundDark,
          },
        ]}
      />
      <Animated.View
        style={[
          animatedTiltStyle,
          { flex: 1, paddingTop: safeAreaInsets.top, backgroundColor: colors.background, zIndex: 1 },
        ]}
      >
        <Stack direction="row" gap="sm" align="center" style={{ padding: spacing.sm }}>
          <Pressable onPress={openDrawer} style={{ padding: spacing.sm }}>
            <EvilIcons name="navicon" size={24} color={colors.text.primary} />
          </Pressable>
          <Heading weight="bold">Start</Heading>
        </Stack>
        {children}
      </Animated.View>
    </>
  )
}

export function CustomDrawerContent(props: DrawerContentComponentProps) {
  const progress = useDrawerProgress()
  const safeAreaInsets = useSafeAreaInsets()

  const animatedStyle = useAnimatedStyle(() => {
    return {
      marginTop: interpolate(progress.value, [0, 1], [0, safeAreaInsets.top]),
    }
  })

  return (
    <View style={{ flex: 1, backgroundColor: colors.backgroundSecondary }}>
      <Animated.View style={[animatedStyle, styles.container]}>
        <Animated.View style={[styles.drawerContent]}>
          <DrawerContentScrollView {...props} scrollEnabled={false} contentContainerStyle={styles.scrollContent}>
            <View style={styles.header}>
              <Heading color="inverse" style={{ fontSize: 32, letterSpacing: -0.5 }}>
                Menu
              </Heading>
            </View>
            <DrawerItemList {...props} />
          </DrawerContentScrollView>
        </Animated.View>
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    zIndex: 0,
    backgroundColor: colors.backgroundDark,
    borderTopLeftRadius: borders.radius["2xl"],
  },
  drawerContent: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: spacing.lg,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    marginBottom: spacing.sm,
  },
})
