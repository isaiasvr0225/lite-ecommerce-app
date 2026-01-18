import { Stack } from "expo-router";
const Layout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="change-phone-number" options={{
        animation:'slide_from_right'
      }}/>
      <Stack.Screen name="change-email" options={{
        animation:'slide_from_right'
      }}/>
      <Stack.Screen name="change-password" options={{
        animation:'slide_from_right'
      }}/>
      <Stack.Screen name="my-vehicles" options={{
        animation:'slide_from_right'
      }}/>
    </Stack>
    
  );
};

export default Layout;
