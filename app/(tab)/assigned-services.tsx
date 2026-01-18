import { BackgroundWrapper } from "@presentation/components/molecules";
import { PrimaryButton } from "@presentation/components/templates/button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Overlay } from "@rneui/themed";
import { FlashList } from "@shopify/flash-list";
import {
  AlignLeft,
  AlignRight,
  Calendar,
  CaptionsOff,
  CheckCircle,
  CircleX,
  Flag,
  FlagTriangleRight,
  MapPin,
  Package,
  PackagePlus,
  PackageX,
  RedoDot,
  Route,
  Smile,
  Timer,
  X,
  Zap,
} from "@tamagui/lucide-icons";
import { router, useFocusEffect } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, BackHandler, StyleSheet, ToastAndroid } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { s } from "react-native-wind";
import { getAssignedCreditClientBookingsService } from "src/aplication/services/CarrierService";
import { getAssignedCreditClientBookings } from "src/Infrastructure/api/GetAssignedCreditClientBookings";
import { putStartServiceByBookingId } from "src/Infrastructure/api/PutStartServiceByBookingId";
import { CreditClientBookingModel, CreditClientServiceRoute } from "~/src/model/CreditClientBookingModel";
import { UserLoggedModel } from "src/model/UserLoggedModel";
import {
  Avatar,
  Button,
  Fieldset,
  H1,
  H4,
  ScrollView,
  Section,
  Separator,
  Spinner,
  Text,
  TextArea,
  ToggleGroup,
  View,
  XStack,
  YStack,
} from "tamagui";
import * as Location from "expo-location";
import { putCarrierCurrentLocationByBookingId } from "src/Infrastructure/api/PutCarrierCurrentLocationByBookingId";
import { ServiceRouteDetailsModal } from "~/src/presentation/components/service-route-details-modal";
import { useQuery } from "@tanstack/react-query";
import { useGetLoggedCarrierDoc } from "~/src/presentation/custom-hooks/useGetLoggedCarrierDoc";


const AssignedService = () => {
  const { top } = useSafeAreaInsets();

  const {carrierLoggedDocumentNumber} = useGetLoggedCarrierDoc();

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

  const query = useQuery({
    queryKey: ['assigned-bookings', carrierLoggedDocumentNumber],
    queryFn: ({ queryKey }) => getAssignedCreditClientBookings(Number(queryKey[1])),
    enabled: !!carrierLoggedDocumentNumber,
  });

  if (query.isLoading) return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#faf4f4' }}>
          <ActivityIndicator size="large" color="#da0f32" />
        </View>
  );

  return (
    <>
      <SafeAreaView style={{ flex: 1 }}>
        <BackgroundWrapper backgroundColor={'#faf4f4'}>
          <Text marginTop={top} style={s`text-center text-xl mt-2`}>
            Mis Servicios Asignados
          </Text>

          <Separator backgroundColor={'$gray10'} marginVertical={15} />

          {(query.data && !query.isLoading) && (
            <FlashList
              data={query.data}
              renderItem={({ item }: {item: CreditClientBookingModel}) => <CreditClientAssignedService item={item} />}
              estimatedItemSize={10}
            />
          )}
          
          {query.data === null && (
            <YStack mt={20}>
              <XStack
                backgroundColor={'$main_brand'}
                style={s`flex flex-row items-center justify-center self-center rounded-full h-40 w-40 mt-32`}>
                <CheckCircle color={'white'} size={60} />
              </XStack>
              <H1
                marginTop={'$6'}
                color={'rgb(17 24 39)'}
                fontFamily={'$body'}
                textAlign="center"
                width={'90%'}
                style={s`self-center text-3xl font-bold text-gray-800 mt-4 text-center font-sans`}>
                Todo en orden
              </H1>
              <H4
                fontFamily={'$body'}
                width={'90%'}
                style={s`text-xl text-gray-600 text-center mt-2  self-center`}>
                No tienes servicios asignados
              </H4>
            </YStack>
          )}
        </BackgroundWrapper>
      </SafeAreaView>
    </>
  );
};

const CreditClientAssignedService = ({
  item,

}: {
  item: CreditClientBookingModel;
}) => {

  const [userLoggedRole, setUserLoggedRole] = useState('');

  const [defaultVehiclePlate, setDefaultVehiclePlate] = useState<string>();

  const [isServiceRouteDetailsModalShown, setIsServiceRouteDetailsModalShown] = useState(false);

  const [isLoaderShown, setIsLoaderShown] = useState(false);
  
  const [serviceRouteListForModal, setServiceRouteListForModal] = useState<CreditClientServiceRoute[]>();

  const [isStartServiceOverlayVisible, setIsStartServiceOverlayVisible] =
    useState(false);

  const [isVehicleErrorOverlayVisible, setIsVehicleErrorOverlayVisible] =
    useState(false);

  
  useEffect(() => {

    (async () => {

    const userLoggedRoleStored: string = String(await AsyncStorage.getItem("userLoggedRole"));

    setUserLoggedRole(userLoggedRoleStored);
  
    })();
  
  }, []);

  useFocusEffect(() => {

    (async () => {
      const defaultVehiclePlate = String(await AsyncStorage.getItem("selectedDefaultVehiclePlate"))

      setDefaultVehiclePlate(defaultVehiclePlate);
    })();

  });

  const onOverlayConfirmBtnPress = async () => {

    try {
      setIsLoaderShown(true);

      let { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert('Permisos de localización denegados.');
        return;
      }

      let currentLocation = await Location.getCurrentPositionAsync({});

      await AsyncStorage.setItem('currentAssignedService', JSON.stringify(item));

      await putStartServiceByBookingId(item.bookingId, {
        lat: currentLocation.coords.latitude,
        lng: currentLocation.coords.longitude,
      });

      await AsyncStorage.setItem('isCreditClientServiceRunning', 'true');
      router.push({
        pathname: '/(tracking)/dedicated-service-tracking',
      });
    } catch {
      
      Alert.alert("❌ Error", "No se pudo iniciar el servicio, intenta nuevamente.");

    } finally {
      setIsLoaderShown(false);
      setIsStartServiceOverlayVisible(false);
    }

  };

  return (
    <>
      <XStack
        width={'100%'}
        padding={10}
        gap={10}
        backgroundColor={'#faf4f4'}
        marginTop={2}
        marginBottom={8}
        style={styles.shadowProp}>
        <YStack alignSelf="center">
          <Avatar circular size="$6">
            <Avatar.Image accessibilityLabel="Nate Wienert" src="https://picsum.photos/400/700" />
            <Avatar.Fallback delayMs={600} backgroundColor="$blue10" />
          </Avatar>
          <Text textAlign="center" width={68}>
            {item.companyName}
          </Text>
        </YStack>
        <YStack width={'80%'}>
          <XStack
            width={110}
            backgroundColor={item.serviceAppointment === 'Inmediato' ? '#17171f' : '#faf4f4'}
            gap={5}
            style={s`h-9 justify-center self-start mb-3`}>
            {item.serviceAppointment === 'Inmediato' ? (
              <Zap alignSelf="center" color={'#faf4f4'} />
            ) : (
              <Calendar alignSelf="center" color={'#17171f'} />
            )}

            <Text
              alignSelf="center"
              fontWeight={'bold'}
              color={item.serviceAppointment === 'Inmediato' ? '#faf4f4' : '#17171f'}>
              {item.serviceAppointment}
            </Text>
          </XStack>
          <XStack>
            {item.serviceType === 'Por trayecto' ? <MapPin /> : <Timer alignSelf="center" />}
            <Text fontSize={20} fontWeight={'bold'}>
              Servicio {item.serviceType === 'Por trayecto' ? 'por trayecto' : 'por tiempo'}
            </Text>
          </XStack>
          <XStack gap={5}>
            <Text fontWeight={'bold'}>Origen: </Text>
            <Text width={'90%'}>{item.serviceRouteList[0].direction}</Text>
          </XStack>
          {item.serviceType === 'Por trayecto' ? (
            <XStack gap={5}>
              <Text fontWeight={'bold'}>
                {item.serviceRouteList.length > 2 ? 'Destinos:' : 'Destino:'}
              </Text>
              <Text width={'90%'}>
                {item.serviceRouteList.length > 2
                  ? `${item.serviceRouteList.length - 1} destinos...`
                  : item.serviceRouteList[1].direction}
              </Text>
            </XStack>
          ) : (
            <XStack>
              <Text fontWeight={'bold'}>Tiempo:</Text>
              <Text>
                {item.serviceType.substring(
                  item.serviceType.lastIndexOf(' ', item.serviceType.lastIndexOf(' ') - 1) + 1
                )}
              </Text>
            </XStack>
          )}
          <XStack justifyContent="space-between" mt={10}>
            {/* <YStack>
                 <Text fontSize={15} color={"$gray10"}>
                  {item.serviceDistance}
                </Text> 
                <Text fontSize={20} fontWeight={"bold"} color={"#da0f32"} alignSelf="center">
                  COP {item.carrierAmount}
                </Text> 
              </YStack> */}
          </XStack>

          <Button
            height={50}
            width={'100%'}
            pressStyle={{ backgroundColor: '$gray5' }}
            //backgroundColor={'$gray7'}
            style={s`rounded-xl text-sm mt-2 mb-3 self-center`}
            icon={Route}
            onPress={() => {
              setServiceRouteListForModal([...item.serviceRouteList]);
              setIsServiceRouteDetailsModalShown(true);
            }}>
            Ruteo del Servicio
          </Button>

          <Button
            height={50}
            width={'100%'}
            pressStyle={{ backgroundColor: '$main_brand' }}
            backgroundColor={'$main_brand'}
            color={'white'}
            style={s`rounded-xl text-sm mb-3 self-center`}
            icon={Flag}
            onPress={() => {
              if (defaultVehiclePlate !== item.vehicleLicensePlateNumber) {
                setIsVehicleErrorOverlayVisible(true);
                return;
              }
              setIsStartServiceOverlayVisible(true);
            }}>
            Iniciar Servicio
          </Button>
        </YStack>
      </XStack>

      <Overlay
        isVisible={isStartServiceOverlayVisible}
        overlayStyle={{ borderRadius: 20, width: '90%', height: isLoaderShown ? 200 : 300 }}
        style={{ backgroundColor: '#faf4f4', borderRadius: 20 }}>
        {isLoaderShown ? (
          <Section flex={1} justifyContent="center">
            <Spinner color={'#F22F46'} size="large" />
          </Section>
        ) : (
          <Section paddingVertical={50}>
            <Text style={s`text-xl text-black text-center font-bold`}>Iniciar servicio</Text>
            <Text style={s`text-lg text-gray-500 text-center font-bold`}>
              ¿Desea iniciar este servicio?
            </Text>
            <XStack width={'100%'} justifyContent="center" gap={10} marginTop={20}>
              <PrimaryButton
                width={'40%'}
                backgroundColor={'#da0f32'}
                style={s`rounded-xl text-lg  mt-6 self-center`}
                onPress={onOverlayConfirmBtnPress}>
                Si, iniciar
              </PrimaryButton>
              <PrimaryButton
                width={'40%'}
                backgroundColor={'$gray10'}
                style={s`rounded-xl text-lg  mt-6 self-center`}
                onPress={() => setIsStartServiceOverlayVisible(false)}>
                Cancelar
              </PrimaryButton>
            </XStack>
          </Section>
        )}
      </Overlay>

      <Overlay
        isVisible={isVehicleErrorOverlayVisible}
        overlayStyle={{ borderRadius: 20, width: '90%', height: 300 }}
        style={{ backgroundColor: '#faf4f4', borderRadius: 10 }}>
        <Section paddingVertical={50}>
          <CircleX color={'#da0f32'} size={'$6'} alignSelf="center" marginBottom={20} />
          <Text style={s`text-xl text-black text-center font-bold`}>¡Vehículos no coinciden!</Text>
          <Text style={s`text-lg text-gray-500 text-center font-bold`}>
            El vehículo asignado a este servicio no coincide con tu vehículo predeterminado.
          </Text>
          <Fieldset horizontal marginTop={20} gap={10} alignSelf="center">
            <Text style={s`text-lg font-bold `}>Vehículo asignado:</Text>
            <Text style={s`text-lg text-gray-500 font-bold`}>{item.vehicleLicensePlateNumber}</Text>
          </Fieldset>
          <Fieldset horizontal marginTop={5} gap={10} alignSelf="center">
            <Text style={s`text-lg font-bold `}>Vehículo predeterminado:</Text>
            <Text style={s`text-lg text-gray-500 font-bold`}>{defaultVehiclePlate}</Text>
          </Fieldset>
          <PrimaryButton
            width={'40%'}
            backgroundColor={'#da0f32'}
            style={s`rounded-xl text-lg  mt-6 self-center`}
            onPress={() => setIsVehicleErrorOverlayVisible(false)}>
            OK
          </PrimaryButton>
        </Section>
      </Overlay>

      <ServiceRouteDetailsModal
        isOpen={isServiceRouteDetailsModalShown}
        serviceRouteList={serviceRouteListForModal}
        onXIconPress={() => setIsServiceRouteDetailsModalShown(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  shadowProp: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    borderRadius: 10,
    elevation: 5,
  },
});

export default AssignedService;
