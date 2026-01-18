import { Spinner, View } from "tamagui";
import { router } from "expo-router";
import { useEffect } from "react";

const Onboarding = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/(onboarding)/welcome");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View
      bg={"white"}
      flex={1}
      justifyContent="center"
      alignItems="center"
    >
      <Spinner size="large" color={"#da0f32"} />
    </View>
  );
};

export default Onboarding;
