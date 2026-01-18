import AsyncStorage from '@react-native-async-storage/async-storage';
import { Bike, CaptionsOff, Car, Check, ChevronDown, Flag, MapPin, Package, PackagePlus, RedoDot, Route, Section, Timer, X } from '@tamagui/lucide-icons';
import { FC, useEffect, useRef, useState } from 'react';
import { s } from 'react-native-wind';
import { AlertDialog, Avatar, Checkbox, CheckboxProps, Circle, Fieldset, H2, Input, Label, PopoverProps, RadioGroup, ScrollView, Separator, SizeTokens, Spinner, Text, TextArea, View } from 'tamagui';
import { Adapt, Dialog, H1, H3, H4, Sheet, SheetProps, XStack, YStack } from 'tamagui';
import { VehicleModel } from '~/src/model/CarrierDBWithHisVehicles';
import { BackgroundWrapper } from '~/src/presentation/components/molecules';
import { PrimaryButton } from '~/src/presentation/components/templates/button';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import { postDedicatedCreditClientBooking } from '~/src/Infrastructure/api/PostDedicatedCreditClientBooking';
import { getGeocodedDirection } from '~/src/Infrastructure/api/GetGeocodedDirection';
import { CreateNewBookingByMotorizedDTO, MotorizedServiceRoute, MotorizedTrackingInfo } from '~/src/model/CreateNewBookingByMotorizedDTO';
import { ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { UserLoggedModel } from '~/src/model/UserLoggedModel';
import { useCurrentLocationStore } from '~/src/aplication/stores/directions-store';
import { router } from 'expo-router';
import { putStartServiceByBookingId } from '~/src/Infrastructure/api/PutStartServiceByBookingId';
import * as Location from "expo-location";
import { CreditClientBookingModel, MarkerDirection } from '~/src/model/CreditClientBookingModel';
import { Button } from 'tamagui';
import { putAddNewServiceRoutesByBookingId } from '~/src/Infrastructure/api/PutAddNewServiceRouteByBookingId';
import { useQuery } from '@tanstack/react-query';
import { Popover } from 'tamagui';
import { putCancelServiceByBookingId } from '~/src/Infrastructure/api/PutCancelServiceByBookingId';
import { FinalizeServiceDTO } from '~/src/model/FinalizeServiceDTO';
import { putFinalizeService } from '~/src/Infrastructure/api/PutFinalizeService';
import { useGetDefaultVehiclePlate } from '~/src/presentation/custom-hooks/useGetDefaultVehiclePlate';
import { getVehicleInTransitBookingByPlate } from '~/src/Infrastructure/api/GetVehicleInTransitBookingByPlate';
import { SetServiceRoute } from '~/src/presentation/components/set-service-route';
import useBookingStore from '~/src/aplication/stores/booking-store';
import { AddNewServiceRouteByMotorized } from '~/src/presentation/components/add-new-service-route-by-motorized';
import { ServiceRouteDetailsModal } from '~/src/presentation/components/service-route-details-modal';

const MotorizedHome = () => {
  const {humanReadableDirection} = useCurrentLocationStore();
  const [isStartNewServiceModalOpen, setIsStartNewServiceModalIsOpen] = useState(false);

  const [dedicatedCreditClientService, setDedicatedCreditClientService] =
    useState<CreditClientBookingModel[]>();

  const { defaultVehiclePlate, loading } = useGetDefaultVehiclePlate();

  const query = useQuery({
    queryKey: ['credit-client-bookings', defaultVehiclePlate],
    queryFn: ({ queryKey }) => getVehicleInTransitBookingByPlate(String(queryKey[1])),
    enabled: !!defaultVehiclePlate,
  });

  if (loading || query.isLoading) return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#faf4f4' }}>
          <ActivityIndicator size="large" color="#da0f32" />
        </View>
  );

  if (query.error) return <Text>Error: {query.error.message}</Text>;

  return (
    <>
      <BackgroundWrapper>
        {query.data ? (
          <MotorizedService 
            item={query.data} 
            onConfirmationBtnPress={async () => {
              await query.refetch();
          }}/>
        ) : (
          <YStack mt={20}>
            <XStack
              backgroundColor={'$main_brand'}
              style={s`flex flex-row items-center justify-center self-center rounded-full h-40 w-40 mt-32`}>
              <CaptionsOff color={'white'} size={60} />
            </XStack>
            <H1
              marginTop={'$6'}
              color={'rgb(17 24 39)'}
              fontFamily={'$body'}
              textAlign="center"
              width={'90%'}
              style={s`self-center text-2xl font-bold text-gray-800 mt-4 text-center font-sans`}>
              Sin servicio en curso
            </H1>
            <H4
              fontFamily={'$body'}
              width={'90%'}
              style={s`text-base text-gray-600 text-center mt-2  self-center`}>
              No hay servicio en curso, empieza uno nuevo.
            </H4>
            <PrimaryButton
              color={'white'}
              width={'90%'}
              alignSelf="center"
              style={s`rounded-lg mt-10 text-white`}
              onPress={() => {
                setIsStartNewServiceModalIsOpen(true);
              }}>
              Empezar nuevo servicio
            </PrimaryButton>
          </YStack>
        )}
      </BackgroundWrapper>

      <StartNewServiceModal
        isOpen={isStartNewServiceModalOpen}
        onXIconPress={() => setIsStartNewServiceModalIsOpen(false)}
        onCreateNewBookingBtnPress={() => setIsStartNewServiceModalIsOpen(false)}
      />
    </>
  );
};

const MotorizedService = ({ item, onConfirmationBtnPress }: { item: CreditClientBookingModel | undefined, onConfirmationBtnPress: () => Promise<void> }) => {
  const [isServiceRouteDetailsModalShown, setIsServiceRouteDetailsModalShown] = useState(false);

  const [serviceRouteListForModal, setServiceRouteListForModal] = useState<MotorizedServiceRoute[]>();

  const [isAddNewServiceRouteModalOpen, setIsAddNewServiceRouteModalIsOpen] = useState(false);

  const formattedCurrentDate = new Date().toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });

  return (
    <>
      {item?.serviceStatus === 'Transito' && (
        <XStack
          width={'100%'}
          padding={10}
          gap={10}
          backgroundColor={'#faf4f4'}
          marginTop={20}
          marginBottom={8}
          style={styles.shadowProp}>
          
          <YStack alignSelf="center">
            <Avatar circular size="$6" backgroundColor={'$main_brand'}>
              <Text color={'white'} fontSize={20} fontWeight={'bold'}>
                {item?.companyName.charAt(0)}
              </Text>
            </Avatar>
            <Text textAlign="center" width={68}>
              {item.companyName}
            </Text>
            {/* <Text textAlign="center">⭐Nuevo</Text> */}
          </YStack>
          <YStack width={'80%'}>
          <Text fontSize={20} fontWeight={'bold'}>
            Fecha del servicio: {formattedCurrentDate}
          </Text>
            <XStack justifyContent="space-between"></XStack>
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
              Ruteo actual del servicio
            </Button>
            <Button
              height={50}
              width={'100%'}
              pressStyle={{ backgroundColor: '$black1' }}
              backgroundColor={'$main_brand'}
              color={'white'}
              style={s`rounded-xl text-sm mb-3 self-center`}
              icon={Flag}
              onPress={() => setIsAddNewServiceRouteModalIsOpen(true)}>
              Empezar nueva ruta
            </Button>
            <CancelOrFinalizeServicePopover
              bookingId={item.bookingId}
              placement="bottom" 
              Icon={ChevronDown} 
              Name="bottom-popover"
              onConfirmationBtnPress={onConfirmationBtnPress}
            />
          </YStack>
        </XStack>
      )}

      <ServiceRouteDetailsModal
        isOpen={isServiceRouteDetailsModalShown}
        serviceRouteList={serviceRouteListForModal}
        onXIconPress={() => setIsServiceRouteDetailsModalShown(false)}
      />

      <AddNewServiceRouteModal
        bookingId={item ? item.bookingId : ''}
        serviceConsecutive={item?.serviceRouteList[item?.serviceRouteList.length - 1].id}
        isOpen={isAddNewServiceRouteModalOpen}
        onXIconPress={() => setIsAddNewServiceRouteModalIsOpen(false)}
        onCreateNewBookingBtnPress={() => setIsAddNewServiceRouteModalIsOpen(false)}
      />
    </>
  );
};

interface StartNewServiceModalProps extends SheetProps {
  isOpen: boolean;
  onXIconPress: () => void;
  onCreateNewBookingBtnPress: () => void;
}

const StartNewServiceModal: FC<StartNewServiceModalProps> = ({ ...props }) => {
  const selectListItems = [
    { name: 'Bogota' },
    { name: 'Barranquilla' },
    { name: 'Cartagena' },
    { name: 'Medellin' },
  ];

    const {humanReadableDirection} = useCurrentLocationStore();

    const {bookingInfo, resetBookingInfo} = useBookingStore();

    const [carrierLoggedInfo, setCarrierLoggedInfo] = useState<UserLoggedModel>();

    const [vehicleInfo, setVehicleInfo] = useState<VehicleModel>();

    const [isLoaderShown, setIsLoaderShown] = useState(false);

    const [radioGroupValue, setRadiogroupValue] = useState('Vuelta');

    const placesAutocompleteRef = useRef<any>();

    useEffect(() => {
      
      (async () => {

        const vehicleInfoFromStorage = await AsyncStorage.getItem('selectedDefaultVehicleInfo');

        const carrierInfoFromStorage = await AsyncStorage.getItem(
          "userLoggedInfo"
        );

        if (vehicleInfoFromStorage && carrierInfoFromStorage) {
          setVehicleInfo(JSON.parse(vehicleInfoFromStorage));
          setCarrierLoggedInfo(JSON.parse(carrierInfoFromStorage));
        }
      })();

    }, []);

    const onConfirmBtnPress = async () => {
      setIsLoaderShown(true);

      let { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert('Permisos de localización denegados.');
        return;
      }

      let currentLocation = await Location.getCurrentPositionAsync({});
      
      try {
      const originDirectionGeoDecoded = await getGeocodedDirection(
        bookingInfo.serviceRouteList[0].direction
      );

      const destinationDirectionGeoDecoded = await getGeocodedDirection(
        bookingInfo.serviceRouteList[bookingInfo.serviceRouteList.length - 1].direction
      );

      if(!vehicleInfo || !carrierLoggedInfo) return;
  
      const dedicatedCreditClientBookingToSave: CreateNewBookingByMotorizedDTO =
        {
          bookingId: uuidv4(),
          nit: Number(vehicleInfo.companyNit),
          carrierDocumentNumber: carrierLoggedInfo.documentNumber,
          vehicleLicensePlateNumber: vehicleInfo.licensePlateNumber,
          serviceType: radioGroupValue,
          serviceAppointment: 'Inmediato',
          serviceRouteList: [...bookingInfo.serviceRouteList],
          markerDirectionList: [
            {
              id: "origen",
              lat: originDirectionGeoDecoded?.latitude,
              lng: originDirectionGeoDecoded?.longitude,
            },
            {
              id: "destino",
              lat: destinationDirectionGeoDecoded?.latitude,
              lng: destinationDirectionGeoDecoded?.longitude,
            },
          ],
          serviceCreationDate: new Date().toISOString(),
        };
        await postDedicatedCreditClientBooking(
          dedicatedCreditClientBookingToSave
        );

        const motorizedTrackingInfo: MotorizedTrackingInfo = {
          bookingId: dedicatedCreditClientBookingToSave.bookingId,
          serviceRouteList: [...bookingInfo.serviceRouteList],
          markerDirectionList: [...dedicatedCreditClientBookingToSave.markerDirectionList]
        }

        await AsyncStorage.setItem(
          "currentMotorizedServiceInfo",
          JSON.stringify(motorizedTrackingInfo)
        );

        await AsyncStorage.setItem(
          'currentBookingId',
          dedicatedCreditClientBookingToSave.bookingId
        );

        await putStartServiceByBookingId(dedicatedCreditClientBookingToSave.bookingId, {
          lat: currentLocation.coords.latitude,
          lng: currentLocation.coords.longitude,
        });

        router.navigate({
          pathname: '/(tracking)/motorized-tracking'
        });

        props.onCreateNewBookingBtnPress();

        await AsyncStorage.setItem("isCreditClientServiceRunning", "true");

        await AsyncStorage.setItem(
          'stopType',
          radioGroupValue
        );

        resetBookingInfo();

      } catch (error) {
        console.log(error);
        Alert.alert("❌ Error", "No se pudo crear el servicio, intenta nuevamente.");
      } finally {
        setIsLoaderShown(false);
      }
    };

    return (
      <Dialog modal open={props.isOpen}>
        {/* <Dialog.Trigger asChild>
        <Button>Show Dialog</Button>
      </Dialog.Trigger> */}

        <Adapt when="sm" platform="touch">
          <Sheet
            animation="quick"
            zIndex={200000}
            snapPoints={[100]}
            modal
            //dismissOnOverlayPress
          >
            <Sheet.Frame padding="$4">
              <Adapt.Contents />
            </Sheet.Frame>
            <Sheet.Overlay
              animation="lazy"
              enterStyle={{ opacity: 0 }}
              exitStyle={{ opacity: 0 }}
            />
          </Sheet>
        </Adapt>

        <Dialog.Portal>
          {/* // <Dialog.Overlay
          //key="overlay"
          //animation="slow"
          //opacity={0.5}
          //enterStyle={{ opacity: 0 }}
          //exitStyle={{ opacity: 0 }}
        ///>  */}

          <Dialog.Content
            bordered
            elevate
            key="content"
            animateOnly={['transform', 'opacity']}
            animation={[
              'quick',
              {
                opacity: {
                  overshootClamping: true,
                },
              },
            ]}
            enterStyle={{ x: 0, y: -20, opacity: 0, scale: 0.9 }}
            exitStyle={{ x: 0, y: 10, opacity: 0, scale: 0.95 }}
            gap="$2">
            <XStack>
              <X
                backgroundColor={'$gray3'}
                style={s`ml-4 rounded-full`}
                size={'$2.5'}
                onPress={props.onXIconPress}
              />
              <XStack flex={1} justifyContent="center">
                <H3
                  alignSelf="center"
                  fontFamily={'$body'}
                  //fontWeight={'bold'}
                  style={s`text-xl text-center`}>
                  Empezar servicio de hoy
                </H3>
              </XStack>
            </XStack>
            <Separator my={15} backgroundColor={'$gray3'} />

            <ScrollView
              //contentContainerStyle={}
              keyboardShouldPersistTaps={'always'}
              style={{ width: '100%' }}>
              <YStack marginBottom={10} ml={38}>
                <Label fontSize={16} fontWeight={'bold'}>
                  Tipo de servicio:
                </Label>
                <RadioGroup
                  aria-labelledby="Select one item"
                  defaultValue="Vuelta"
                  name="form"
                  onValueChange={setRadiogroupValue}>
                  <XStack gap={20}>
                    <RadioGroupItemWithLabel size="$4" value="Vuelta" label="Vuelta" />
                    <RadioGroupItemWithLabel size="$4" value="Entrega" label="Entrega" />
                  </XStack>
                </RadioGroup>
              </YStack>

              <Text fontSize="$5" fontWeight="bold" mt={10} ml={35}>
                Empieza con la primera ruta del día
              </Text>

              <SetServiceRoute stopType={radioGroupValue}/>
              <PrimaryButton
                color={'white'}
                width={'90%'}
                alignSelf="center"
                style={s`rounded-lg mt-10 text-white`}
                onPress={onConfirmBtnPress}>
                {isLoaderShown ? <Spinner color={'white'} size="small" /> : 'Crear servicio'}
              </PrimaryButton>
            </ScrollView>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>
    );
};

interface AddNewServiceRouteModalProps extends SheetProps {
  isOpen: boolean;
  bookingId: string;
  serviceConsecutive: number | undefined;
  onXIconPress: () => void;
  onCreateNewBookingBtnPress: () => void;
}

const AddNewServiceRouteModal: FC<AddNewServiceRouteModalProps> = ({ ...props }) => {

  const selectListItems = [
    { name: 'Bogota' },
    { name: 'Barranquilla' },
    { name: 'Cartagena' },
    { name: 'Medellin' },
  ];

    const {humanReadableDirection} = useCurrentLocationStore();

  const { bookingInfo } = useBookingStore();

    const [carrierLoggedInfo, setCarrierLoggedInfo] = useState<UserLoggedModel>();

    const [vehicleInfo, setVehicleInfo] = useState<VehicleModel>();

    const [isLoaderShown, setIsLoaderShown] = useState(false);

    const [radioGroupValue, setRadiogroupValue] = useState('Vuelta');

    const [originDirection, setOriginDirection] = useState('');

    const [originCity, setOriginCity] = useState('');

    const [toBeDoneOrigin, setToBeDoneOrigin] = useState('');

    const [destinationDirection, setDestinationDirection] = useState('');

    const [destinationCity, setDestinationCity] = useState('');

    const [toBeDoneDestination, setToBeDoneDestination] = useState('');

    //const [serviceConsecutive, setServiceConsecutive] = useState(0);

    const placesAutocompleteRef = useRef<any>();

    useEffect(() => {
      const onMount = async () => {

        const vehicleInfoFromStorage = await AsyncStorage.getItem('selectedDefaultVehicleInfo');

        const carrierInfoFromStorage = await AsyncStorage.getItem(
          "userLoggedInfo"
        );

        if (vehicleInfoFromStorage && carrierInfoFromStorage) {
          setVehicleInfo(JSON.parse(vehicleInfoFromStorage));
          setCarrierLoggedInfo(JSON.parse(carrierInfoFromStorage));
        }
      };

        onMount();
    }, []);

  const onConfirmBtnPress = async () => {

    try {

      if (!vehicleInfo || !carrierLoggedInfo || !props.serviceConsecutive) return;

      setIsLoaderShown(true);
      
      const originDirectionGeoDecoded = await getGeocodedDirection(
        bookingInfo.serviceRouteList[0].direction
      );

      const destinationDirectionGeoDecoded = await getGeocodedDirection(
        bookingInfo.serviceRouteList[bookingInfo.serviceRouteList.length - 1].direction
      );

      const newServiceRouteList: MotorizedServiceRoute[] = [...bookingInfo.serviceRouteList];
      const newMarkerList: MarkerDirection[] = [
        {
          id: 'origen',
          lat: originDirectionGeoDecoded?.latitude,
          lng: originDirectionGeoDecoded?.longitude,
        },
        {
          id: 'destino',
          lat: destinationDirectionGeoDecoded?.latitude,
          lng: destinationDirectionGeoDecoded?.longitude,
        },
      ];

      await putAddNewServiceRoutesByBookingId(props.bookingId, {
        newServiceRouteList,
        newMarkerList,
      });

      const motorizedTrackingInfo: MotorizedTrackingInfo = {
        bookingId: props.bookingId,
        serviceRouteList: [...bookingInfo.serviceRouteList],
        markerDirectionList: [...newMarkerList],
      };

      await AsyncStorage.setItem(
        'currentMotorizedServiceInfo',
        JSON.stringify(motorizedTrackingInfo)
      );

      router.navigate({
        pathname: '/(tracking)/motorized-tracking',
      });

      props.onCreateNewBookingBtnPress();

      await AsyncStorage.setItem('isCreditClientServiceRunning', 'true');
    } catch (error) {
      Alert.alert('❌ Error', 'No se pudo crear el servicio, intenta nuevamente.');
    } finally {
      setIsLoaderShown(false);
    }
  };

    return (
      <Dialog modal open={props.isOpen}>
        <Adapt when="sm" platform="touch">
          <Sheet animation="quick" zIndex={200000} snapPoints={[100]} modal>
            <Sheet.Frame padding="$4">
              <Adapt.Contents />
            </Sheet.Frame>
            <Sheet.Overlay
              animation="lazy"
              enterStyle={{ opacity: 0 }}
              exitStyle={{ opacity: 0 }}
            />
          </Sheet>
        </Adapt>

        <Dialog.Portal>
          <Dialog.Content
            bordered
            elevate
            key="content"
            animateOnly={['transform', 'opacity']}
            animation={[
              'quick',
              {
                opacity: {
                  overshootClamping: true,
                },
              },
            ]}
            enterStyle={{ x: 0, y: -20, opacity: 0, scale: 0.9 }}
            exitStyle={{ x: 0, y: 10, opacity: 0, scale: 0.95 }}
            gap="$2">
            <XStack>
              <X
                backgroundColor={'$gray3'}
                style={s`ml-4 rounded-full`}
                size={'$2.5'}
                onPress={props.onXIconPress}
              />
              <XStack flex={1} justifyContent="center" mt={10}>
                <H3
                  alignSelf="center"
                  fontFamily={'$body'}
                  //fontWeight={'bold'}
                  style={s`text-xl text-center`}>
                  Agregar y empezar nueva ruta
                </H3>
              </XStack>
            </XStack>
            <Separator my={15} backgroundColor={'$gray3'} />

            <ScrollView
              //contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
              keyboardShouldPersistTaps={'always'}
              style={{ width: '100%' }}
            >
              <AddNewServiceRouteByMotorized 
                serviceConsecutiveNumber={props.serviceConsecutive}
              />
              <PrimaryButton
                color={'white'}
                width={'90%'}
                alignSelf="center"
                style={s`rounded-lg mt-10 text-white`}
                onPress={onConfirmBtnPress}>
                {isLoaderShown ? <Spinner color={'white'} size="small" /> : 'Crear y empezar ruta'}
              </PrimaryButton>
            </ScrollView>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>
    );
};

function RadioGroupItemWithLabel(props: {
  size: SizeTokens
  value: string
  label: string
}) {
  const id = `radiogroup-${props.value}`
  return (
    <XStack alignItems="center" space="$4">
      <RadioGroup.Item value={props.value} id={id} size={props.size}>
        <RadioGroup.Indicator backgroundColor={'$main_brand'}/>
      </RadioGroup.Item>

      <Label size={props.size} htmlFor={id}>
        {props.label}
      </Label>
    </XStack>
  )
}

function CancelOrFinalizeServicePopover({
  Icon,
  Name,
  shouldAdapt,
  bookingId,
  ...props
}: PopoverProps & { Icon?: any; Name?: string; shouldAdapt?: boolean, bookingId: string | undefined, onConfirmationBtnPress: () => Promise<void>}) {

  const onCancelServiceConfirmationBtnPress = async () => {
    if(!bookingId) return;
    try {
      await putCancelServiceByBookingId(bookingId);
      await props.onConfirmationBtnPress();
      Alert.alert('✔ Servicio cancelado correctamente.');
      await AsyncStorage.removeItem("currentBookingId");
    } catch (error) {
      Alert.alert('❌ Error al cancelar el servicio, intenta de nuevo otra vez.')
    }
  }


  const onFinalizeServiceConfirmationBtnPress = async () => {
    if(!bookingId) return;
    try {
      const finalizeServiceDTO: FinalizeServiceDTO = {
        bookingId,
        linkPDFRemesa: ''
      }
      await putFinalizeService(finalizeServiceDTO);
      await props.onConfirmationBtnPress();
      Alert.alert('✔ Servicio finalizado correctamente.');
      await AsyncStorage.removeItem("currentBookingId");
    } catch (error) {
      Alert.alert('❌ Error al finalizar el servicio, intenta de nuevo otra vez.')
    }
  }

  return (
    <Popover size="$5" allowFlip stayInFrame offset={15} resize {...props}>
      <Popover.Trigger asChild>
        <Button icon={Icon} />
      </Popover.Trigger>

      {shouldAdapt && (
        <Adapt when="sm" platform="touch">
          <Popover.Sheet animation="lazy" modal dismissOnSnapToBottom>
            <Popover.Sheet.Frame padding="$4">
              <Adapt.Contents />
            </Popover.Sheet.Frame>
            <Popover.Sheet.Overlay
              backgroundColor="$shadowColor"
              animation="lazy"
              enterStyle={{ opacity: 0 }}
              exitStyle={{ opacity: 0 }}
            />
          </Popover.Sheet>
        </Adapt>
      )}

      <Popover.Content
        borderWidth={1}
        borderColor="$borderColor"
        enterStyle={{ y: -10, opacity: 0 }}
        exitStyle={{ y: -10, opacity: 0 }}
        elevate
        animation={[
          'quick',
          {
            opacity: {
              overshootClamping: true,
            },
          },
        ]}>
        <Popover.Arrow borderWidth={1} borderColor="$borderColor" />
        <YStack gap="$3">
          <AlertDialog native>
            <AlertDialog.Trigger asChild>
              <Button>Cancelar servicio</Button>
            </AlertDialog.Trigger>

            <AlertDialog.Portal>
              <AlertDialog.Overlay
                key="overlay"
                animation="quick"
                opacity={0.5}
                enterStyle={{ opacity: 0 }}
                exitStyle={{ opacity: 0 }}
              />
              <AlertDialog.Content
                bordered
                elevate
                key="content"
                animation={[
                  'quick',
                  {
                    opacity: {
                      overshootClamping: true,
                    },
                  },
                ]}
                enterStyle={{ x: 0, y: -20, opacity: 0, scale: 0.9 }}
                exitStyle={{ x: 0, y: 10, opacity: 0, scale: 0.95 }}
                x={0}
                scale={1}
                opacity={1}
                y={0}>
                <YStack gap="$4">
                  <AlertDialog.Title>Cancelar servicio</AlertDialog.Title>
                  <AlertDialog.Description>
                    ¿Estás seguro de cancelar el servicio?
                  </AlertDialog.Description>

                  <XStack gap="$3" justifyContent="flex-end">
                    <AlertDialog.Action 
                      asChild
                      onPress={onCancelServiceConfirmationBtnPress}
                    >
                      <Button>
                        Si, cancelar
                      </Button>
                    </AlertDialog.Action>
                    <AlertDialog.Cancel asChild>
                      <Button>Salir</Button>
                    </AlertDialog.Cancel>
                  </XStack>
                </YStack>
              </AlertDialog.Content>
            </AlertDialog.Portal>
          </AlertDialog>

          <AlertDialog native>
            <AlertDialog.Trigger asChild>
              <Button
                bg={'$main_brand'}
                color={'white'}
              >
                Finalizar servicio de hoy
              </Button>
            </AlertDialog.Trigger>

            <AlertDialog.Portal>
              <AlertDialog.Overlay
                key="overlay"
                animation="quick"
                opacity={0.5}
                enterStyle={{ opacity: 0 }}
                exitStyle={{ opacity: 0 }}
              />
              <AlertDialog.Content
                bordered
                elevate
                key="content"
                animation={[
                  'quick',
                  {
                    opacity: {
                      overshootClamping: true,
                    },
                  },
                ]}
                enterStyle={{ x: 0, y: -20, opacity: 0, scale: 0.9 }}
                exitStyle={{ x: 0, y: 10, opacity: 0, scale: 0.95 }}
                x={0}
                scale={1}
                opacity={1}
                y={0}>
                <YStack gap="$4">
                  <AlertDialog.Title>Finalizar servicio</AlertDialog.Title>
                  <AlertDialog.Description>
                    ¿Estás seguro de finalizar el servicio?
                  </AlertDialog.Description>

                  <XStack gap="$3" justifyContent="flex-end">
                    <AlertDialog.Action 
                      asChild
                      onPress={onFinalizeServiceConfirmationBtnPress}
                    >
                      <Button>
                        Si, finalizar
                      </Button>
                    </AlertDialog.Action>
                    <AlertDialog.Cancel asChild>
                      <Button>Salir</Button>
                    </AlertDialog.Cancel>
                  </XStack>
                </YStack>
              </AlertDialog.Content>
            </AlertDialog.Portal>
          </AlertDialog>
        </YStack>
      </Popover.Content>
    </Popover>
  );
}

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

export default MotorizedHome;
