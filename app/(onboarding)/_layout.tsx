import { Stack } from "expo-router";
const Layout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />

      <Stack.Screen name="welcome" />

      <Stack.Screen
        name="allow-gps"
        options={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      />

    </Stack>
  );
};

export default Layout;
