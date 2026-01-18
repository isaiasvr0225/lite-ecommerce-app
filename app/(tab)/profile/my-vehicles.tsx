import { BackgroundWrapper } from "@presentation/components/molecules";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ArrowLeft, Car, Check, ChevronRight } from "@tamagui/lucide-icons";
import { router, useFocusEffect } from "expo-router";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { s } from "react-native-wind";
import { getCarrierWithHisVehiclesByDocument } from "src/Infrastructure/api/GetCarrierWithHisVehiclesByDocument";
import { VehicleModel } from "src/model/CarrierDBWithHisVehicles";
import { UserLoggedModel } from "src/model/UserLoggedModel";
import { Checkbox, Separator } from "tamagui";
import { View } from "tamagui";
import { Card } from "tamagui";
import { H5, Stack, Text, XStack, YStack } from "tamagui";

const MyVehicles = () => {
  const [carrierLoggedDocumentNumber, setCarrierLoggedDocumentNumber] =
    useState<number>();

  const [vehicleList, setVehicleList] = useState<VehicleModel[]>([]);

  const [selectedVehicle, setSelectedVehicle] = useState("");

  useEffect(() => {
    const onMount = async () => {
      const userLoggedJsonValue = await AsyncStorage.getItem("userLoggedInfo");

      if (userLoggedJsonValue !== null) {
        const userLoggedInfo: UserLoggedModel = JSON.parse(userLoggedJsonValue);
        setCarrierLoggedDocumentNumber(userLoggedInfo.documentNumber)
      }
    };

    onMount();
  }, []);

  useEffect(() => {
    const getCarrierWithHisVehicles = async () => {
      if(!carrierLoggedDocumentNumber) return;
      const response = await getCarrierWithHisVehiclesByDocument(carrierLoggedDocumentNumber);
      setVehicleList(response.vehicleList);

      setSelectedVehicle(
        String(await AsyncStorage.getItem("selectedDefaultVehiclePlate"))
      );
    };

    getCarrierWithHisVehicles();
  }, [carrierLoggedDocumentNumber]);

  return (
    <>
      <SafeAreaView style={{ flex: 1 }}>
        <BackgroundWrapper>
          <XStack gap="$6" marginTop={20} marginBottom={5} paddingLeft={20}>
            <ArrowLeft marginTop={4} onPress={() => router.back()} w={50} />
            <Text style={s`text-xl font-bold`}>Mis Vehículos</Text>
          </XStack>
          <Separator
            width={"100%"}
            backgroundColor={"$gray10"}
            marginVertical={15}
            marginBottom={30}
          />
          <View style={s`p-4`}>
            <Stack space="$3">
              {vehicleList &&
                vehicleList.map((vehicle) => (
                  <Card
                    key={vehicle.licensePlateNumber}
                    bordered
                    elevate
                    style={[
                      s`p-4 border`,
                      selectedVehicle === vehicle.licensePlateNumber
                        ? s`border-green-500`
                        : s`border-gray-300`,
                    ]}
                    onPress={() =>
                      setSelectedVehicle(vehicle.licensePlateNumber)
                    }
                  >
                    <XStack gap="$2">
                      <Car size={24} alignSelf="center" />
                      <Text style={s`text-xl font-bold`}>
                        {vehicle.vehicleType}
                      </Text>
                    </XStack>
                    <Text style={s`text-gray-500`}>{vehicle.model}</Text>
                    <Text style={s`text-gray-700`}>
                      Placa: {vehicle.licensePlateNumber}
                    </Text>
                    <View style={s`flex-row items-center mt-2`}>
                      <Checkbox
                        checked={selectedVehicle === vehicle.licensePlateNumber}
                        onCheckedChange={async () => {
                          setSelectedVehicle(vehicle.licensePlateNumber);
                          await AsyncStorage.setItem(
                            "selectedDefaultVehiclePlate",
                            vehicle.licensePlateNumber
                          );
                        }}
                      >
                        <Checkbox.Indicator>
                          <Check color={"green"} />
                        </Checkbox.Indicator>
                      </Checkbox>
                      <Text style={s`ml-2 text-gray-600`}>
                        Vehículo predeterminado
                      </Text>
                    </View>
                  </Card>
                ))}
            </Stack>
          </View>
        </BackgroundWrapper>
      </SafeAreaView>
    </>
  );
};

export default MyVehicles;
