import { Bike, Check, Circle, Package, PackagePlus, RedoDot, X } from "@tamagui/lucide-icons";
import { FC, useEffect, useState } from "react";
import { s } from "react-native-wind";
import { Fieldset, ScrollView, TextArea, XStack } from "tamagui";
import { Text } from "tamagui";
import { Separator } from "tamagui";
import { Section } from "tamagui";
import { H3, H4 } from "tamagui";
import { Adapt, Dialog, Sheet, SheetProps } from "tamagui";
import { getBookingById } from "~/src/Infrastructure/api/GetBookingById";
import { CreditClientServiceRoute } from "~/src/model/CreditClientBookingModel";
import { PrimaryButton } from "../templates/button";
import { StopCompletionModal } from "../stop-completion-modal";
import CameraModal from "../camera-modal";

interface ServiceRouteModalProps extends SheetProps {
    bookingId: string | undefined;
    isOpen: boolean;
    onXIconPress: () => void;
    onFinishBtnPress?: () => void;
  }
  
  export const ServiceRouteModal: FC<ServiceRouteModalProps> = ({ ...props }) => {
    const [serviceRouteList, setServiceRouteList] = useState<CreditClientServiceRoute[]>();

    const [
      currentServiceRoteForStopCompletationModal,
      setCurrentServiceRoteForStopCompletationModal,
    ] = useState<CreditClientServiceRoute | undefined>();

    const [isStopCompletationModalOpen, setIsStopCompletationModalOpen] = useState(false);

    const [loading, setLoading] = useState(true);

    const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);

    const [currentCameraPurpose, setCurrentCameraPurpose] = useState('');

    const onComponentMount = async () => {
      if (!props.bookingId) return;

      const serviceRouteListResponse = await getBookingById(props.bookingId);
      setServiceRouteList(serviceRouteListResponse.serviceRouteList);
    };

    useEffect(() => {
      onComponentMount();
    }, [props.bookingId]);

    function capitalizeFirstLetter(str: string) {
      return str.charAt(0).toUpperCase() + str.slice(1);
    }

    return (
      <>
        <Dialog modal open={props.isOpen}>
          {/* <Dialog.Trigger asChild>
          <Button>Show Dialog</Button>
        </Dialog.Trigger> */}

          <Adapt when="sm" platform="touch">
            <Sheet
              animation="quick"
              //zIndex={20000}
              snapPoints={[96]}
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
              <X
                marginTop={20}
                marginLeft={10}
                backgroundColor={'$gray3'}
                style={s`ml-4 rounded-full`}
                size={'$2.5'}
                onPress={props.onXIconPress}
              />
              <H3
                alignSelf="center"
                fontFamily={'$body'}
                fontWeight={'bold'}
                style={s`text-xl text-center self-center`}>
                Ruta del servicio
              </H3>

              <H4
                fontFamily={'$body'}
                width={'95%'}
                style={s`text-gray-600 text-sm text-center self-center`}>
                Adjunta las evidencias de cada entrega y notifica algún inconveniente.
              </H4>

              <Section paddingVertical={10} paddingHorizontal={10}>
                <ScrollView showsVerticalScrollIndicator={false} style={{ height: '85%' }}>
                  {serviceRouteList?.map((serviceRouteDetail) => (
                    <Section marginBottom={10} key={serviceRouteDetail.id}>
                      <Separator marginVertical={15} bc={'$gray8'} />
                      <XStack width={'100%'} justifyContent="space-between">
                        <XStack gap={5}>
                          {serviceRouteDetail.stopType === 'Entrega' ? (
                            <Package />
                          ) : serviceRouteDetail.stopType.includes('Retorno') ? (
                            <RedoDot />
                          ) : serviceRouteDetail.stopType === 'Origen' ? (
                            <Circle color={'green'} />
                          ) : serviceRouteDetail.stopType === 'Vuelta' ? (
                            <Bike />
                          ) : (
                            <PackagePlus />
                          )}
                          <Text style={s`text-lg text-center font-bold`}>
                            {serviceRouteDetail.stopType}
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
                      {serviceRouteDetail.serviceExecutionHour && (
                        <Fieldset gap="$4" horizontal paddingLeft={20}>
                          <Text width={200} justifyContent="flex-end" htmlFor="tipo-carga">
                            Hora
                          </Text>
                          <Text flex={1} width={130} fontWeight={'bold'} htmlFor="tipo-carga">
                            {serviceRouteDetail.serviceExecutionHour}
                          </Text>
                        </Fieldset>
                      )}
                      {serviceRouteDetail.serviceExecutionHour && <Separator marginVertical={15} />}
                      {serviceRouteDetail.clientName && (
                        <Fieldset gap="$4" horizontal paddingLeft={20}>
                          <Text width={200} justifyContent="flex-end" htmlFor="tipo-carga">
                            Cliente
                          </Text>
                          <Text flex={1} width={130} fontWeight={'bold'} htmlFor="tipo-carga">
                            {serviceRouteDetail.clientName}
                          </Text>
                        </Fieldset>
                      )}
                      {serviceRouteDetail.clientName && <Separator marginVertical={15} />}
                      <Fieldset gap="$4" horizontal paddingLeft={20}>
                        <Text width={200} justifyContent="flex-end" htmlFor="tipo-carga">
                          Ciudad
                        </Text>
                        <Text flex={1} width={130} htmlFor="tipo-carga">
                          {serviceRouteDetail.city}
                        </Text>
                      </Fieldset>
                      <Separator marginVertical={15} />
                      {serviceRouteDetail.freightType && (
                        <Fieldset gap="$4" horizontal paddingLeft={20}>
                          <Text width={200} justifyContent="flex-end" htmlFor="tipo-carga">
                            Tipo de carga
                          </Text>
                          <Text flex={1} width={130} htmlFor="tipo-carga">
                            {serviceRouteDetail.freightType}
                          </Text>
                        </Fieldset>
                      )}
                      {serviceRouteDetail.freightType && <Separator marginVertical={15} />}
                      {serviceRouteDetail.freightQuantity && (
                        <Fieldset gap="$4" horizontal paddingLeft={20}>
                          <Text width={200} justifyContent="flex-end" htmlFor="tipo-carga">
                            Cantidad
                          </Text>
                          <Text flex={1} width={130} htmlFor="tipo-carga">
                            {serviceRouteDetail.freightQuantity}
                          </Text>
                        </Fieldset>
                      )}
                      {serviceRouteDetail.freightQuantity && <Separator marginVertical={15} />}
                      {serviceRouteDetail.freightWeight && (
                        <Fieldset gap="$4" horizontal paddingLeft={20}>
                          <Text width={200} justifyContent="flex-end" htmlFor="tipo-carga">
                            Peso
                          </Text>
                          <Text flex={1} width={130} htmlFor="tipo-carga">
                            {serviceRouteDetail.freightWeight}
                          </Text>
                        </Fieldset>
                      )}
                      {serviceRouteDetail.freightWeight && <Separator marginVertical={15} />}
                      {serviceRouteDetail.freightDimensions && (
                        <Fieldset gap="$4" horizontal paddingLeft={20}>
                          <Text width={200} justifyContent="flex-end" htmlFor="tipo-carga">
                            Dimensiones
                          </Text>
                          <Text flex={1} width={130} htmlFor="tipo-carga">
                            {serviceRouteDetail.freightDimensions}
                          </Text>
                        </Fieldset>
                      )}
                      {serviceRouteDetail.freightDimensions && <Separator marginVertical={15} />}
                      {serviceRouteDetail.freightPackagingType && (
                        <Fieldset gap="$4" horizontal paddingLeft={20}>
                          <Text width={200} justifyContent="flex-end" htmlFor="tipo-carga">
                            Tipo de embalaje
                          </Text>
                          <Text flex={1} width={130} htmlFor="tipo-carga">
                            {serviceRouteDetail.freightPackagingType}
                          </Text>
                        </Fieldset>
                      )}
                      {serviceRouteDetail.freightPackagingType && <Separator marginVertical={15} />}
                      {serviceRouteDetail.description && (
                        <Fieldset horizontal paddingLeft={20}>
                          <Text width={200} justifyContent="flex-end" htmlFor="tipo-carga">
                            Descripción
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
                      {serviceRouteDetail.serviceStatus !== 'Pendiente' ? (
                        <XStack
                          height={55}
                          width={'100%'}
                          borderWidth={1}
                          borderColor={
                            serviceRouteDetail.serviceStatus === 'Completado' ||
                            serviceRouteDetail.serviceStatus === 'Entregado'
                              ? 'green'
                              : 'red'
                          }
                          borderRadius={30}
                          mt={20}
                          justifyContent="center"
                          backgroundColor={'$gray4'}
                          gap={10}
                        >
                          {serviceRouteDetail.serviceStatus === 'Completado' ||
                          serviceRouteDetail.serviceStatus === 'Entregado' ? (
                            <Check color={'green'} alignSelf="center" />
                          ) : (
                            <X color={'red'} alignSelf="center" />
                          )}
                          <Text fontWeight={'bold'} fontSize={18} alignSelf="center">
                            {serviceRouteDetail.serviceStatus}
                          </Text>
                        </XStack>
                      ) : serviceRouteDetail.stopType === 'Origen' ? null : (
                        <PrimaryButton
                          height={55}
                          width={'100%'}
                          //icon={Check}
                          style={s`rounded-xl text-xl mt-5 self-center`}
                          onPress={() => {
                            setCurrentServiceRoteForStopCompletationModal(serviceRouteDetail);
                            setIsStopCompletationModalOpen(true);
                          }}>
                          {serviceRouteDetail.stopType === 'Recogida' ||
                          serviceRouteDetail.stopType.includes('Retorno')
                            ? 'Completar'
                            : serviceRouteDetail.stopType === 'Vuelta'
                              ? 'Completar vuelta'
                              : 'Completar entrega'}
                        </PrimaryButton>
                      )}
                    </Section>
                  ))}
                </ScrollView>
              </Section>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog>
        <StopCompletionModal
          bookingId={props.bookingId}
          currentServiceRoute={currentServiceRoteForStopCompletationModal}
          serviceRouteList={serviceRouteList}
          isOpen={isStopCompletationModalOpen}
          onOpenChange={setIsStopCompletationModalOpen}
          onFinalizeBtnPress={() => {
            onComponentMount();
            setIsStopCompletationModalOpen(false);
          }}
        />
        <CameraModal
          isOpen={isCameraModalOpen}
          onXIconPress={() => setIsCameraModalOpen(false)}
          onSaveBtnPress={() => setIsCameraModalOpen(false)}
        />
      </>
    );
  };