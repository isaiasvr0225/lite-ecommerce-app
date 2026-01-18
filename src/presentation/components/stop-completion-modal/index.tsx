import { FC, useState } from "react";
import { Adapt, Button, Dialog, H3, ScrollView, Sheet, SheetProps, Spinner, Text, TextArea } from "tamagui";
import { DedicatedCreditClientServiceRoute } from "~/src/model/CreditClientBookingModel";
import { useSaveImage } from "../../custom-hooks/useSaveImage";
import { putServiceRouteByBookingId } from "~/src/Infrastructure/api/PutServiceRouteByBookingId";
import { Alert, KeyboardAvoidingView, Platform } from "react-native";
import SelectListWithLabel from "~/src/aplication/stores/select";
import { Camera, Check } from "@tamagui/lucide-icons";
import CameraModal from "../camera-modal";

interface StopCompletionModalProps extends SheetProps{
    isOpen: boolean;
    bookingId: string | undefined;
    currentServiceRoute: DedicatedCreditClientServiceRoute | undefined;
    serviceRouteList: DedicatedCreditClientServiceRoute[] | undefined;
    onFinalizeBtnPress: () => void;
}

export const StopCompletionModal: FC<StopCompletionModalProps> = ({ ...props }) => {
  
    const returnOrPickupStatusSelectList = [
      { name: "Completado" },
      { name: "No completado" },
    ];
  
    const deliveryStatusSelectList = [
      { name: "Entregado" },
      { name: "No entregado" },
      { name: "Devuelto" },
    ];
  
    const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);
  
    const [isLoaderShown, setIsLoarderShown] = useState(false);
  
    const [deliveryStatus, setDeliveryStatus] = useState('');
  
    const [carrierNotes, setCarrierNotes] = useState('');
  
    const [photoUrl, setPhotoUrl] = useState('');
  
    function capitalizeFirstLetter(str: string | undefined) {
      if(!str) return;
      return str.charAt(0).toUpperCase() + str.slice(1);
    }
  
    const onFinalizeBtnPress = async () => {
  
      setIsLoarderShown(true);
  
      if(!props.currentServiceRoute) return;
  
      const photoName = props.currentServiceRoute.stopType === "Entrega" ? 
                              `Cumplido-${props.bookingId}${Date.now()}` :
                              `Foto-de-Evidencia-${props.bookingId}${Date.now()}`;
  
      const savedPhotoUrl = photoUrl ? await useSaveImage(photoUrl, photoName) : '';
  
      const currentDate = new Date();
      const formatedCurrentDate: string = currentDate.toLocaleString("es-ES", {
        //year: "numeric",
        //month: "long",
        //day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true, // Usa `true` para formato 12 horas con AM/PM
      });
  
      console.log(formatedCurrentDate);
  
      const serviceRouteToUpdate: DedicatedCreditClientServiceRoute = {
        ...props.currentServiceRoute,
        carrierNotes: carrierNotes,
        serviceCompletionHour: formatedCurrentDate,
        serviceStatus: deliveryStatus,
        urlFotoCumplido: props.currentServiceRoute.stopType === "Entrega" ? savedPhotoUrl : '',
        freightVerificationPhotoUrl: (props.currentServiceRoute.stopType === "Recogida"       ||
                                      props.currentServiceRoute.stopType.includes('Retorno')) 
                                      ? savedPhotoUrl : '',
      };
    
      // Crear un nuevo arreglo actualizando solo el elemento con el id correspondiente
      const updatedServiceRouteList = props.serviceRouteList?.map((route) =>
        route.id === serviceRouteToUpdate.id ? serviceRouteToUpdate : route
      );
  
      try {
        if (!updatedServiceRouteList || !props.bookingId) return;
  
        await putServiceRouteByBookingId(
          updatedServiceRouteList,
          props.bookingId
        );
  
        props.onFinalizeBtnPress();
  
        setDeliveryStatus('');
        setCarrierNotes('');
        setPhotoUrl('');
  
      } catch (error) {
        Alert.alert('Ocurrió un error, intenta nuevamente');
      } finally {
        setIsLoarderShown(false);
      }
  
    }
  
    return (
      <Dialog modal open={props.isOpen}>
        <Adapt when="sm" platform="touch">
          <Sheet
            animation="bouncy"
            modal
            snapPoints={[65]}
            //zIndex={100000}
            dismissOnSnapToBottom
            {...props}>
            <Sheet.Overlay />
            <Sheet.Handle />
            <Sheet.Frame>
              <ScrollView
                contentContainerStyle={{ height: '50%' }}
                style={{ height: '50%' }}
                //keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}>
                <H3 alignSelf="center" fontFamily="$body" fontWeight="bold" marginVertical={10}>
                  {props.currentServiceRoute?.stopType === 'Recogida' ||
                  props.currentServiceRoute?.stopType.includes('Retorno')
                    ? 'Finalizar parada'
                    : props.currentServiceRoute?.stopType === 'Vuelta'
                      ? 'Finalizar vuelta'
                      : 'Finalizar entrega'}
                </H3>

                <SelectListWithLabel
                  size="$5"
                  items={
                    props.currentServiceRoute?.stopType === 'Entrega'
                      ? deliveryStatusSelectList
                      : returnOrPickupStatusSelectList
                  }
                  label={
                    props.currentServiceRoute?.stopType === 'Entrega'
                      ? 'Estado de la entrega'
                      : 'Estado'
                  }
                  alignSelf="center"
                  width="80%"
                  hasHorizontalAlign={false}
                  onValueChange={(value) => {
                    setDeliveryStatus(value);
                  }}
                />

                <Text
                  fontSize={16}
                  marginLeft={25}
                  marginTop={10}
                  marginBottom={2}
                  fontWeight="bold">
                  Notas
                </Text>

                <TextArea
                  size="$4"
                  alignSelf="center"
                  borderWidth={2}
                  width="90%"
                  placeholder="Agrega una breve descripción..."
                  onChangeText={(value) => setCarrierNotes(value)}
                  textAlignVertical="top"
                />

                {/* <PrimaryInput placeholder="Write something..."/> */}

                <Text
                  fontSize={16}
                  marginLeft={25}
                  marginTop={10}
                  marginBottom={2}
                  fontWeight="bold">
                  {props.currentServiceRoute?.stopType === 'Recogida' ||
                  props.currentServiceRoute?.stopType.includes('Retorno')
                    ? 'Evidencia fotográfica'
                    : 'Foto del cumplido'}
                </Text>

                <Button
                  icon={photoUrl ? <Check color={'green'} /> : Camera}
                  size="$5"
                  borderWidth={photoUrl ? 1 : 0}
                  borderColor={photoUrl ? 'green' : ''}
                  backgroundColor="$gray5"
                  alignSelf="center"
                  width="90%"
                  marginBottom={40}
                  onPress={() => setIsCameraModalOpen(true)}>
                  Tomar foto
                </Button>

                <Button
                  size="$5"
                  color="white"
                  backgroundColor="$main_brand"
                  alignSelf="center"
                  width="90%"
                  onPress={onFinalizeBtnPress}>
                  {isLoaderShown ? <Spinner color={'white'} size="small" /> : 'Finalizar'}
                </Button>
              </ScrollView>

              <CameraModal
                isOpen={isCameraModalOpen}
                onXIconPress={() => setIsCameraModalOpen(false)}
                onSaveBtnPress={(photoUrl) => {
                  setIsCameraModalOpen(false);
                  setPhotoUrl(photoUrl);
                }}
              />
            </Sheet.Frame>
          </Sheet>
        </Adapt>
      </Dialog>
    );
  };