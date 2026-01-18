import { ToastAndroid, BackHandler } from "react-native";
import React, { useState } from "react";
import { BackgroundWrapper } from "@presentation/components/molecules";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import {
  H5,
  Button,
  Input,
  Separator,
  Sheet,
  XStack,
  YStack,
  Adapt,
  Dialog,
  Fieldset,
  Label,
  Paragraph,
  TooltipSimple,
  Unspaced,
  SheetProps,
  H2,
  H3,
  Avatar,
  Text,
} from "tamagui";
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Image,
  UserCircle,
  X,
} from "@tamagui/lucide-icons";
import { s } from "react-native-wind";
import modal from "@app/modal";
import { position } from "react-native-wind/dist/styles/layout/position";
import { router, useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserLoggedModel } from "~/src/model/UserLoggedModel";
import { VehicleModel } from "~/src/model/CarrierDBWithHisVehicles";

const Profile = () => {
  const [open, setOpen] = useState(false);

  const [carrierLoggedName, setCarrierLoggedName] = useState<string>('');

  const [carrierType, setCarrierType] = useState<string | null>(null);

  const [vehicleInfo, setVehicleInfo] = useState<VehicleModel>();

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

  useFocusEffect(() => {
    const getUserLoggedInfo = async () => {
      try {
        const userLoggedJsonValue = await AsyncStorage.getItem(
          "userLoggedInfo"
        );

        if (userLoggedJsonValue !== null) {

          const carrierLoggedInfo: UserLoggedModel = JSON.parse(userLoggedJsonValue); // Convertir el string a un objeto
          

          setCarrierLoggedName(carrierLoggedInfo.fullName);
          setCarrierType(carrierLoggedInfo.role);
        } else {
          console.log(
            `No se encontró ningún valor para la clave userLoggedInfo`
          );
          return null;
        }
      } catch (error) {
        console.error("Error al obtener el objeto:", error);
        return null;
      }
    };

const fetchVehicleInfo = async () => {
          const vehicleInfoFromStorage = await AsyncStorage.getItem('selectedDefaultVehicleInfo');
          if (vehicleInfoFromStorage) {
            const parsedVehicleInfo = JSON.parse(vehicleInfoFromStorage);
            setVehicleInfo(parsedVehicleInfo);
          }
        };
    getUserLoggedInfo();

    fetchVehicleInfo();
  });

  return (
    <BackgroundWrapper>
      <SafeAreaView style={{ backgroundColor: 'white', flex: 1 }}>
        <YStack>
          <XStack
            justifyContent="flex-start"
            marginHorizontal={15}
            gap={10}
            marginTop={20}
            onPress={() => {
              setOpen(true);
            }}>
            <Avatar circular size="$8">
              <Avatar.Image
                accessibilityLabel="Nate Wienert"
                src="https://images.unsplash.com/photo-1531384441138-2736e62e0918?&w=100&h=100&dpr=2&q=80"
              />
              <Avatar.Fallback delayMs={600} backgroundColor="$blue10" />
            </Avatar>
            <XStack alignSelf="center">
              <H5 fontFamily={'$body'} style={s`text-lg`}>
                Editar mi foto de perfil
              </H5>
              <ChevronRight alignSelf="center" />
            </XStack>
          </XStack>
          <Separator marginVertical={15} />
          <YStack marginLeft={25}>
            <Text>Nombre</Text>
            <Text style={s`text-xl font-bold`}>{carrierLoggedName}</Text>
          </YStack>
          <Separator marginVertical={15} />

          {carrierType?.includes('DEDICATED') && 
          <YStack marginLeft={25}>
            <Text>Cliente</Text>
            <XStack mt={20} gap={10}>
              <Avatar circular size="$6" backgroundColor={'$main_brand'}>
                <Text color={'white'} fontSize={20} fontWeight={'bold'}>
                  {vehicleInfo?.companyName.charAt(0)}
                </Text>
              </Avatar>
              <YStack>
                <Text fontSize={20} fontWeight={'bold'}>
                  {vehicleInfo?.companyName}
                </Text>
                <Text fontSize={17}>NIT: {vehicleInfo?.companyNit}</Text>
              </YStack>
            </XStack>
          </YStack>}
          
          <Separator marginVertical={15} />
          <XStack
            justifyContent="space-between"
            marginHorizontal={15}
            onPress={() => {
              router.push({
                pathname: '/(tab)/profile/my-vehicles',
              });
            }}>
            <H5 fontFamily={'$body'} style={s`text-xl`}>
              Mis Vehículos{' '}
            </H5>
            <ChevronRight alignSelf="center" />
          </XStack>
          <Separator marginVertical={15} height={40} />
          <XStack
            justifyContent="space-between"
            marginHorizontal={15}
            onPress={() => {
              router.push({
                pathname: '/(tab)/profile/change-phone-number',
              });
            }}>
            <H5 fontFamily={'$body'} style={s`text-xl`}>
              Número de teléfono
            </H5>
            <XStack alignSelf="center">
              <H5 fontFamily={'$body'} style={s`text-lg`}>
                3*******94
              </H5>
              <ChevronRight alignSelf="center" />
            </XStack>
          </XStack>
          <Separator marginVertical={15} height={40} />
          <XStack
            justifyContent="space-between"
            marginHorizontal={15}
            onPress={() => {
              router.push({
                pathname: '/(tab)/profile/change-email',
              });
            }}>
            <H5 fontFamily={'$body'} style={s`text-xl`}>
              Correo electrónico
            </H5>
            <ChevronRight alignSelf="center" />
          </XStack>
          <Separator marginVertical={15} height={40} />
          <XStack
            justifyContent="space-between"
            marginHorizontal={15}
            onPress={() => {
              router.push({
                pathname: '/(tab)/profile/change-password',
              });
            }}>
            <H5 fontFamily={'$body'} style={s`text-xl`}>
              Cambiar mi contraseña
            </H5>
            <ChevronRight alignSelf="center" />
          </XStack>
          <Separator marginVertical={15} height={40} />
          <XStack
            justifyContent="space-between"
            marginHorizontal={15}
            onPress={async () => {
              await AsyncStorage.removeItem('jwtToken');
              await AsyncStorage.removeItem('userLoggedRole');
              await AsyncStorage.removeItem('userLoggedInfo');

              router.push({
                pathname: '/(onboarding)',
              });
            }}>
            <H5 fontFamily={'$body'} color={'red'} style={s`text-xl`}>
              Cerrar sesión
            </H5>
            <ChevronRight alignSelf="center" />
          </XStack>
          <Separator marginVertical={15} height={40} />

          <ProfileImagePicker open={open} onOpenChange={setOpen} />
        </YStack>
      </SafeAreaView>
    </BackgroundWrapper>
  );
};

const ProfileImagePicker = (props: SheetProps) => {
  return (
    <Sheet
      animation="lazy"
      modal
      snapPoints={[20]}
      dismissOnSnapToBottom
      {...props}
    >
      <Sheet.Overlay />
      <Sheet.Handle />
      <Sheet.Frame>
        <YStack
          width={"100%"}
          height={"100%"}
          justifyContent="space-evenly"
          alignContent="center"
        >
          <H3 alignSelf="center" fontFamily={"$body"} fontWeight={"bold"}>
            Elegir foto de perfil
          </H3>
          <Button
            icon={Image}
            color={"white"}
            backgroundColor={"#da0f32"}
            alignSelf="center"
            width={"60%"}
            height={"30%"}
          >
            Elegir desde galería
          </Button>
        </YStack>
      </Sheet.Frame>
    </Sheet>
  );
};

export default Profile;
