import { BackgroundWrapper } from "@presentation/components/molecules";
import {
  AlignLeft,
  AlignRight,
  Calendar,
  MapPin,
  Timer,
} from "@tamagui/lucide-icons";
import { useFocusEffect } from "expo-router";
import { BackHandler, ToastAndroid } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { s } from "react-native-wind";
import { Separator, Text, ToggleGroup, View, XStack, YStack } from "tamagui";

const ServiceHistory = () => {
  const { top } = useSafeAreaInsets();

  useFocusEffect(() => {
      const onBackPress = () => {
        ToastAndroid.show(
          "No puedes regresar desde esta pantalla",
          ToastAndroid.SHORT
        );
        return true; // Bloquea el botón atrás
      };
  
      BackHandler.addEventListener("hardwareBackPress", onBackPress);
  
      return () =>
        BackHandler.removeEventListener("hardwareBackPress", onBackPress);
    });

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <BackgroundWrapper backgroundColor={"#faf4f4"} flex={1}>
        <Text marginTop={top} style={s`text-center text-2xl`}>
          Historial de mis servicios
        </Text>
        <Separator backgroundColor={"#faf4f4"} marginVertical={15} />
        <ToggleGroup
          defaultValue="requesting-service-history"
          orientation={"horizontal"}
          backgroundColor={"#faf4f4"}
          alignSelf="center"
          id={"2"}
          type={"single"} // since this demo switches between loosen types
          size={"$5"}
        >
          <ToggleGroup.Item value="requesting-service-history" aria-label="Left aligned" width={150}>
            <Text>Solicitudes</Text>
          </ToggleGroup.Item>
          <ToggleGroup.Item value="assigned-service-history" aria-label="Right aligned" width={150}>
            <Text>Asignados</Text>
          </ToggleGroup.Item>
        </ToggleGroup>

        
      </BackgroundWrapper>
    </SafeAreaView>
  );
};

export default ServiceHistory;
