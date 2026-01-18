import { Bike, Check, Circle, Package, PackagePlus, RedoDot, X } from "@tamagui/lucide-icons";
import { FC } from "react";
import { s } from "react-native-wind";
import { Fieldset, Text, TextArea, XStack } from "tamagui";
import { Adapt, Dialog, H3, ScrollView, Separator, Sheet, SheetProps, YStack } from "tamagui";
import { MotorizedServiceRoute } from "~/src/model/CreateNewBookingByMotorizedDTO";
import { CreditClientServiceRoute } from "~/src/model/CreditClientBookingModel";

interface ServiceRouteDetailsModalProps extends SheetProps {
  serviceRouteList: MotorizedServiceRoute[] | CreditClientServiceRoute[] | undefined;
  isOpen: boolean;
  onXIconPress: () => void;
  onFinishBtnPress?: () => void;
}

export const ServiceRouteDetailsModal: FC<ServiceRouteDetailsModalProps> = ({
  ...props
}) => {

  return (
    <Dialog modal open={props.isOpen}>
      <Adapt when="sm" platform="touch">
        <Sheet animation="quick" zIndex={200000} snapPoints={[96]} modal>
          <Sheet.Frame padding="$4">
            <Adapt.Contents />
          </Sheet.Frame>
          <Sheet.Overlay animation="lazy" enterStyle={{ opacity: 0 }} exitStyle={{ opacity: 0 }} />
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
            Ruteo y detalles actuales del servicio
          </H3>

          <ScrollView showsVerticalScrollIndicator={false} style={{ height: '85%' }}>
            {props.serviceRouteList?.map((serviceRouteDetail, index) => (
              <>
                <YStack key={index}>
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
                  {serviceRouteDetail.city && <Separator marginVertical={15} />}
                  <Fieldset gap="$4" horizontal paddingLeft={20}>
                    <Text width={200} justifyContent="flex-end" htmlFor="tipo-carga">
                      Ciudad
                    </Text>
                    <Text flex={1} width={130} htmlFor="tipo-carga">
                      {serviceRouteDetail.city}
                    </Text>
                  </Fieldset>
                  <Separator marginVertical={15} />
                  {serviceRouteDetail.description && <Separator marginVertical={15} />}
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
                  {serviceRouteDetail.serviceStatus !== 'Pendiente' && (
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
                      gap={10}>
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
                  )}
                </YStack>
              </>
            ))}
          </ScrollView>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog>
  );
};