import localImages from "@presentation/assets/images";
import {
  BackgroundWrapper,
  CarryLogo,
} from "@presentation/components/molecules";
import {
  Calendar,
  Check,
  ClipboardPenLine,
  Filter,
  Info,
  MapPin,
  Pin,
  Route,
  SlidersHorizontal,
  Timer,
  User,
  X,
  Zap,
} from "@tamagui/lucide-icons";
import { Link, router, useFocusEffect } from "expo-router";
import { FC, useEffect, useState } from "react";
import {
  BackHandler,
  ScrollView,
  StyleSheet,
  ToastAndroid,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { s } from "react-native-wind";
import {
  Article,
  Avatar,
  Button,
  Fieldset,
  H3,
  H4,
  Image,
  RadioGroup,
  Section,
  Separator,
  Sheet,
  SheetProps,
  Switch,
  Text,
  TextArea,
  View,
  XStack,
  YStack,
} from "tamagui";
import { database } from "../../src/Infrastructure/config/FirebaseConfig";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { BookingFirebaseModel, FirebaseServiceRoute } from "src/model/BookingFirebaseModel";
import { FlashList } from "@shopify/flash-list";
import getHumanReadableDirection from "src/Infrastructure/api/GetHumanReadableDirection";
import { useCurrentLocationStore } from "src/aplication/stores/directions-store";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getDistance } from "geolib";
import useBookingStore from "src/aplication/stores/booking-store";
import useCarrierStore from "src/aplication/stores/carrier-store";
import { ServiceRoute } from "../../src/model/BookingFirebaseModel";

const RequestingServicesView = () => {
  const { top } = useSafeAreaInsets();

  const [isServiceDetailsModalOpen, setIsServiceDetailsModalOpen] =
    useState(false);

  const [currentCityName, setCurrentCityName] = useState<any>();

  const { currentLatitude, currentLongitude } = useCurrentLocationStore();

  const [ordinaryClientServices, setOrdinaryClientServices] = useState<
    BookingFirebaseModel[]
  >([]);

  const { setCarrierInfo } = useCarrierStore();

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
          const userLoggedInfo = JSON.parse(userLoggedJsonValue); // Convertir el string a un objeto

          setCarrierInfo({ documentNumber: userLoggedInfo.documentNumber });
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

    getUserLoggedInfo();
  });

  /*
  useEffect(() => {
    const onMount = async () => {
      try {
        //TODO: Descomentar para prod
        // Obtener la dirección legible
        const direction = await getHumanReadableDirection(
          currentLatitude,
          currentLongitude
        );

        const cityName = direction[9].formatted_address.split(",")[0].trim();

        await AsyncStorage.setItem("currentCityName", cityName);

        console.log(cityName); 
        // Configurar la referencia de Firebase y la consulta
        const firebaseCollectionRef = collection(
          database,
          "CashClientsBookingsBogota"
        );

        const firebaseQuery = query(
          firebaseCollectionRef,
          orderBy("servicePriceOffered", "desc")
        );

        // Suscribirse a los cambios en Firebase
        const unsuscribe = onSnapshot(firebaseQuery, (querySnapshot) => {
          setOrdinaryClientServices(
            querySnapshot.docs.map((doc) => {
              const newBookings: BookingFirebaseModel = {
                bookingId: doc.id,
                userName: doc.data().userName,
                carType: doc.data().carType,
                serviceType: doc.data().serviceType,
                serviceAppointment: doc.data().serviceAppointment,
                servicePriceOffered: doc.data().servicePriceOffered,
                serviceRouteList: [
                  ...doc.data().serviceRouteList,
                ],
                markerDirectionList: [...doc.data().markerDirectionList],
                serviceDistance: doc.data().serviceDistance,
                freightType: doc.data().freightType,
                freightQuantity: doc.data().freightQuantity,
                freightWeight: doc.data().freightWeight,
                freightHeight: doc.data().freightHeight,
                freightWidth: doc.data().freightWidth,
                freightDepth: doc.data().freightDepth,
                freightPackagingType: doc.data().freightPackagingType,
                helpers: doc.data().helpers,
                userProfilePhotoUrl: doc.data().userProfilePhotoUrl,
                freightPhotoUrl: doc.data().freightPhotoUrl,
              };

              return newBookings;
            })
          );
        });

        return unsuscribe;
      } catch (error) {
        console.error("Error en onMount:", error);
      }
    };

    const unsubscribePromise = onMount();

    // Limpieza al desmontar el componente
    return () => {
      unsubscribePromise?.then((unsubscribe) => unsubscribe?.());
    };
  }, []); */

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <BackgroundWrapper backgroundColor={"#faf4f4"}>
        <CarryLogo marginTop={5} />
        <XStack
          width={"100%"}
          style={s`border-solid border-gray-300 border-b-2 mt-2 mb-2`}
        />

        <FlashList
          data={ordinaryClientServices}
          renderItem={({ item }) => <RequestingService item={item} />}
          estimatedItemSize={50}
        />
      </BackgroundWrapper>
    </SafeAreaView>
  );
};

//TODO: Calcular la distancia de la ubi actual del Carrier al origen
const RequestingService = (props: {
  item: BookingFirebaseModel;
  setIsServiceDetailsModalOpen?: () => void;
}) => {
  const [isServiceDetailsModalOpen, setIsServiceDetailsModalOpen] =
    useState(false);

  const { setCarrierInfo } = useCarrierStore();

  return (
    <>
      <Link href={`/${props.item.bookingId}`} asChild>
        <XStack
          width={"100%"}
          height={200}
          padding={10}
          marginBottom={10}
          gap={10}
          backgroundColor={"#faf4f4"}
          zIndex={"$0"}
          style={styles.shadowProp}
        >
          <YStack>
            <Avatar circular size="$6">
              <Avatar.Image
                accessibilityLabel="User profile"
                //src={props.item.userProfilePhotoUrl} TODO: Add fallback image
              />
              <Avatar.Fallback
                delayMs={600}
                backgroundColor="$main_brand"
                style={s`flex flex-col justify-center`}
              >
                <User color={"white"} alignSelf="center" />
              </Avatar.Fallback>
            </Avatar>
            <Text textAlign="center">{props.item.userName}</Text>
            <Text textAlign="center">⭐Nuevo</Text>
            <Text textAlign="center" fontSize={10} color={"$gray10"}>
              5 seg
            </Text>
          </YStack>
          <YStack width={"80%"}>
            <XStack flex={1} justifyContent="space-between" gap={5}>
              <XStack>
                {props.item.serviceType === "Por trayecto" ? (
                  <MapPin />
                ) : (
                  <Timer alignSelf="center" />
                )}
                <Text fontSize={20} fontWeight={"bold"} height={30}>
                  Servicio{" "}
                  {props.item.serviceType === "Por trayecto"
                    ? "por trayecto"
                    : "por tiempo"}
                </Text>
              </XStack>
            </XStack>
            <XStack>
              <Text fontWeight={"bold"}>Origen: </Text>
              <Text>{props.item.serviceRouteList[0]?.direction}</Text>
            </XStack>
            {props.item.serviceType === "Por trayecto" ? (
              <XStack>
                <Text fontWeight={"bold"}>
                  {props.item.serviceRouteList.length > 2
                    ? "Destinos:"
                    : "Destino:"}
                </Text>
                <Text>
                  {props.item.serviceRouteList.length > 2
                    ? `${props.item.serviceRouteList.length - 1} destinos...`
                    : props.item.serviceRouteList[props.item.serviceRouteList.length - 1].direction
                  }
                </Text>
              </XStack>
            ) : (
              <XStack>
                <Text fontWeight={"bold"}>Tiempo:</Text>
                <Text>
                  {props.item.serviceType.substring(
                    props.item.serviceType.lastIndexOf(" ") + 1
                  )}{" "}
                  dia
                </Text>
              </XStack>
            )}
            <YStack>
              <Text fontSize={15} color={"$gray10"}>
                {props.item.serviceDistance}
              </Text>
              <Text fontSize={20} fontWeight={"bold"} color={"#da0f32"}>
                COP {props.item.servicePriceOffered}
              </Text>
              <XStack>
                <Button
                  width={"60%"}
                  display="flex"
                  flexDirection="row"
                  justifyContent="flex-start"
                  backgroundColor={"#faf4f4"}
                  padding={0}
                  pressStyle={{
                    backgroundColor: "#faf4f4",
                    borderColor: "#faf4f4",
                  }}
                  onPress={() => setIsServiceDetailsModalOpen(true)}
                >
                  <Text textDecorationLine="underline">Ver más detalles</Text>
                </Button>

                <XStack
                  width={110}
                  backgroundColor={
                    props.item.serviceAppointment === "Inmediato"
                      ? "#17171f"
                      : "#faf4f4"
                  }
                  gap={5}
                  style={s`h-9 justify-center self-center`}
                >
                  {props.item.serviceAppointment === "Inmediato" ? (
                    <Zap alignSelf="center" color={"#faf4f4"} />
                  ) : (
                    <Calendar alignSelf="center" color={"#17171f"} />
                  )}

                  <Text
                    alignSelf="center"
                    fontWeight={"bold"}
                    color={
                      props.item.serviceAppointment === "Inmediato"
                        ? "#faf4f4"
                        : "#17171f"
                    }
                  >
                    {props.item.serviceAppointment}
                  </Text>
                </XStack>
              </XStack>
            </YStack>
          </YStack>
        </XStack>
      </Link>

      <ServiceDetailsModal
        cashClientFirebaseBooking={props.item}
        isOpen={isServiceDetailsModalOpen}
        onOverlayPress={() => setIsServiceDetailsModalOpen(false)}
        onXIconPress={() => setIsServiceDetailsModalOpen(false)}
      />
    </>
  );
};

interface ServiceDetailsModalProps extends SheetProps {
  cashClientFirebaseBooking: BookingFirebaseModel;
  isOpen: boolean;
  onOverlayPress: () => void;
  onXIconPress: () => void;
}

const ServiceDetailsModal: FC<ServiceDetailsModalProps> = ({ ...props }) => {
  return (
    <Sheet
      animation="bouncy"
      modal
      snapPoints={[70]}
      dismissOnSnapToBottom
      open={props.isOpen}
      {...props}>
      <Sheet.Overlay onPress={props.onOverlayPress} />
      <Sheet.Handle />
      <Sheet.Frame>
        <Section paddingVertical={10} paddingHorizontal={10}>
          <Button onPress={() => props.onXIconPress} width={'40%'} style={s`mb-6`} icon={X}>
            Cerrar
          </Button>
          <XStack
            backgroundColor={'$main_brand'}
            style={s`flex flex-row items-center justify-center self-center rounded-full h-20 w-20`}>
            <Route color={'white'} />
          </XStack>

          <ScrollView showsVerticalScrollIndicator={false} style={{ height: '70%' }}>
            <Text style={s`text-xl text-black text-center font-bold my-4`}>
              Detalles de la carga
            </Text>
            <Section>
              <Fieldset gap="$4" horizontal paddingLeft={20}>
                <Text
                  width={200}
                  fontSize={18}
                  fontWeight={'bold'}
                  justifyContent="flex-end"
                  htmlFor="tipo-carga">
                  Tipo de carga
                </Text>
                <Text flex={1} width={130} htmlFor="tipo-carga">
                  {props.cashClientFirebaseBooking.freightType}
                </Text>
              </Fieldset>
              <Separator marginVertical={15} />
              <Fieldset gap="$4" horizontal paddingLeft={20}>
                <Text
                  width={200}
                  fontSize={18}
                  fontWeight={'bold'}
                  justifyContent="flex-end"
                  htmlFor="tipo-carga">
                  Cantidad
                </Text>
                <Text flex={1} width={130} htmlFor="tipo-carga">
                  {props.cashClientFirebaseBooking.freightQuantity}
                </Text>
              </Fieldset>
              <Separator marginVertical={15} />
              <Fieldset gap="$4" horizontal paddingLeft={20}>
                <Text
                  width={200}
                  fontSize={18}
                  fontWeight={'bold'}
                  justifyContent="flex-end"
                  htmlFor="tipo-carga">
                  Dimensiones
                </Text>
                <Text flex={1} width={130} htmlFor="tipo-carga">
                  {`Alto ${props.cashClientFirebaseBooking.freightHeight} X 
                    Largo ${props.cashClientFirebaseBooking.freightWidth} X
                    Ancho ${props.cashClientFirebaseBooking.freightDepth} X` }
                </Text>
              </Fieldset>
              <Separator marginVertical={15} />
              <Fieldset gap="$4" horizontal paddingLeft={20}>
                <Text
                  width={200}
                  fontSize={18}
                  fontWeight={'bold'}
                  justifyContent="flex-end"
                  htmlFor="tipo-carga">
                  Peso
                </Text>
                <Text flex={1} width={130} htmlFor="tipo-carga">
                  {props.cashClientFirebaseBooking.freightWeight}
                </Text>
              </Fieldset>
              <Separator marginVertical={15} />
              <Fieldset gap="$4" horizontal paddingLeft={20}>
                <Text
                  width={200}
                  fontSize={18}
                  fontWeight={'bold'}
                  justifyContent="flex-end"
                  htmlFor="tipo-carga">
                  Auxiliares
                </Text>
                <Text flex={1} width={130} htmlFor="tipo-carga">
                  {props.cashClientFirebaseBooking.helpers
                    ? `Si - ${props.cashClientFirebaseBooking.helpers}`
                    : 'No'}
                </Text>
              </Fieldset>
              <Separator marginVertical={15} />
            </Section>

            <Text style={s`text-xl text-black text-center font-bold my-4`}>Ruta del servicio</Text>
            {props.cashClientFirebaseBooking.serviceRouteList.map((serviceRouteDetail) => (
              <Section marginBottom={10} key={serviceRouteDetail.id}>
                <Separator marginVertical={15} />
                <XStack width={'100%'} justifyContent="space-between">
                  <XStack gap={5}>
                    <MapPin color={serviceRouteDetail.id === 1 ? 'green' : 'red'} />
                    <Text style={s`text-lg text-center font-bold`}>
                      {serviceRouteDetail.id === 1 ? 'Origen' : 'Destino'}
                    </Text>
                  </XStack>
                  <Text
                    textAlign="center"
                    alignSelf="flex-end"
                    paddingTop={5}
                    fontWeight={'bold'}
                    borderRadius={50}
                    backgroundColor={'$gray10'}
                    color={'white'}
                    width={30}
                    height={30}>
                    #{serviceRouteDetail.id}
                  </Text>
                </XStack>
                <Separator marginVertical={15} />
                <Fieldset gap="$4" horizontal paddingLeft={20}>
                  <Text width={200} justifyContent="flex-end" htmlFor="tipo-carga">
                    Dirección
                  </Text>
                  <Text flex={1} width={130} htmlFor="tipo-carga">
                    {serviceRouteDetail.direction}
                  </Text>
                </Fieldset>
                <Separator marginVertical={15} />
                <Fieldset gap="$4" horizontal paddingLeft={20}>
                  <Text width={200} justifyContent="flex-end" htmlFor="tipo-carga">
                    Ciudad
                  </Text>
                  <Text flex={1} width={130} htmlFor="tipo-carga">
                    {serviceRouteDetail.city}
                  </Text>
                </Fieldset>
                <Separator marginVertical={15} />
                {serviceRouteDetail.description && (
                  <Fieldset horizontal paddingLeft={20}>
                    <Text width={200} justifyContent="flex-end" htmlFor="tipo-carga">
                      Descripción
                    </Text>
                    <Text flex={1} width={130} htmlFor="tipo-carga">
                      {serviceRouteDetail.description}
                    </Text>
                    <TextArea
                      disabled
                      size="$4"
                      borderWidth={2}
                      width={'62%'}
                      maxHeight={200}
                      placeholder={serviceRouteDetail.description}
                      style={s`relative right-20`}></TextArea>
                  </Fieldset>
                )}
              </Section>
            ))}
          </ScrollView>
        </Section>
      </Sheet.Frame>
    </Sheet>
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

export default RequestingServicesView;
