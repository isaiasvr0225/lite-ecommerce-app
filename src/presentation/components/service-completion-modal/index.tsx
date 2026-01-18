import { zodResolver } from "@hookform/resolvers/zod";
import { FC, useState } from "react";
import { useForm } from "react-hook-form";
import { Adapt, Dialog, H3, SheetProps, Spinner, Text, YStack } from "tamagui";
import { z } from "zod";
import { useSaveImage } from "../../custom-hooks/useSaveImage";
import { FinalizeServiceDTO } from "~/src/model/FinalizeServiceDTO";
import { putFinalizeService } from "~/src/Infrastructure/api/PutFinalizeService";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";
import { Sheet } from "tamagui";
import { H4 } from "tamagui";
import { Camera, Check, Plus, X } from "@tamagui/lucide-icons";
import { XStack } from "tamagui";
import { Button } from "tamagui";
import { s } from "react-native-wind";
import { Image } from "tamagui";
import { Unspaced } from "tamagui";
import CameraModal from "../camera-modal";

interface ServiceCompletionModalProps extends SheetProps {
  bookingId: string | undefined;
  isOpen: boolean;
  onOverlayPress: () => void;
  onXIconPress: () => void;
  onFinishBtnPress: () => void;
}

export const ServiceCompletionModal: FC<ServiceCompletionModalProps> = ({
  ...props
}) => {
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);

  const [urlFotoRemesa, setUrlFotoRemesa] = useState("");

  const [loading, setLoading] = useState(false);


  const finalizeServiceSchema = z.object({
    linkPDFRemesa: z
      .string()
      .url("Toma una foto de la Remesa"),
  });

  type FormData = z.infer<typeof finalizeServiceSchema>;

  const {
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(finalizeServiceSchema),
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    console.log("Datos válidos:", data);

    if(!props.bookingId) return;

    const imageName = `Foto-Remesa-${props.bookingId}-${Date.now()}`;

    const linkPDFRemesa = await useSaveImage(data.linkPDFRemesa, imageName);

    /* const freightVerificationLink = await useSaveImage( servicePhotosInfo.freightVerificationPhotoLink, imageName('Foto-Verificacion-de-Carga')); */

    const finalizeServiceDTO: FinalizeServiceDTO = {
      bookingId: props.bookingId,
      linkPDFRemesa: String(linkPDFRemesa),
    }

    try {

      await putFinalizeService(finalizeServiceDTO);

      props.onFinishBtnPress();

      router.navigate({
        pathname: "/(tab)/assigned-services",
      });

      await AsyncStorage.removeItem("currentBtnShown");
      await AsyncStorage.removeItem("freightVerificationPhotoLink");
      await AsyncStorage.removeItem("isCreditClientServiceRunning");
      await AsyncStorage.removeItem("currentBookingId");

    } catch (error) {
      setLoading(false);
      //console.log(error);
      Alert.alert('Ocurrió un error, intenta de nuevo.');
    } finally {
      setLoading(false);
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
          snapPoints={[50]}
          modal
          //dismissOnOverlayPress
        >
          <Sheet.Frame padding="$4">
            <Adapt.Contents />
          </Sheet.Frame>
          <Sheet.Overlay
            onPress={props.onOverlayPress}
            animation="lazy"
            enterStyle={{ opacity: 0 }}
            exitStyle={{ opacity: 0 }}
          />
        </Sheet>
      </Adapt>

      <Dialog.Portal>
      {/* //<Dialog.Overlay}
      //    key="overlay"
      //    animation="slow"
      //    opacity={0.5}
      //    enterStyle={{ opacity: 0 }}
      //    exitStyle={{ opacity: 0 }}
      //  /> */}

        <Dialog.Content
          bordered
          elevate
          key="content"
          animateOnly={["transform", "opacity"]}
          animation={[
            "quick",
            {
              opacity: {
                overshootClamping: true,
              },
            },
          ]}
          enterStyle={{ x: 0, y: -20, opacity: 0, scale: 0.9 }}
          exitStyle={{ x: 0, y: 10, opacity: 0, scale: 0.95 }}
          gap="$2"
        >
          <Dialog.Title
            fontFamily={"$body"}
            fontWeight={"bold"}
            textAlign="center"
            marginTop={20}
            fontSize={"$7"}
          >
            <H3
              alignSelf="center"
              fontFamily={"$body"}
              fontWeight={"bold"}
              style={s`text-xl text-center self-center`}
            >
              Finalizar servicio
            </H3>
          </Dialog.Title>
          <H4
            fontFamily={"$body"}
            width={"70%"}
            style={s`text-gray-600 text-sm text-center self-center`}
          >
            Adjunta la foto de la remesa para finalizar el servicio.
          </H4>

          <YStack
            alignSelf="center"
            paddingVertical={10}
            backgroundColor={"#faf4f4"}
            height={180}
            width={"70%"}
            marginTop={20}
            gap={5}
            borderWidth={watch("linkPDFRemesa") ? 0 : 1}
            borderColor={watch("linkPDFRemesa") ? "" : "red"}
          >
            {urlFotoRemesa && (
              <Check alignSelf="flex-end" color={"green"} marginRight={10} />
            )}

            <Text textAlign="center" paddingRight={50}>Foto de la Remesa</Text>

            <XStack gap={20} alignSelf="center">
              <Button
                width={80}
                height={80}
                marginTop={5}
                backgroundColor={"$gray8"}
                onPress={() => {
                  setIsCameraModalOpen(true);
                }}
              >
                <XStack>
                  <Camera color={"#faf4f4"} size={30} />

                  <Plus
                    color={"#faf4f4"}
                    size={20}
                    bottom={8}
                    style={s`absolute`}
                  />
                </XStack>
              </Button>
              <Image
                marginTop={5}
                width={80}
                height={80}
                src={urlFotoRemesa}
                borderRadius={10}
              />
            </XStack>
          </YStack>

          <Dialog.Close displayWhenAdapted asChild>
            <Button
              color={"white"}
              backgroundColor={"#da0f32"}
              theme="active"
              fontWeight={"bold"}
              marginTop={20}
              width={'70%'}
              alignSelf="center"
              aria-label="Close"
              onPress={handleSubmit(onSubmit)}
            >
              {loading ? <Spinner color={"white"} size="small" /> : 'Finalizar servicio'}
            </Button>
          </Dialog.Close>
          <Unspaced>
            <Dialog.Close asChild>
              <Button
                position="absolute"
                top="$3"
                right="$3"
                size="$2"
                circular
                icon={X}
              />
            </Dialog.Close>
          </Unspaced>
        </Dialog.Content>
      </Dialog.Portal>

      <CameraModal
        isOpen={isCameraModalOpen}
        onXIconPress={() => setIsCameraModalOpen(false)}
        onSaveBtnPress={(photoUrl) => {
          setIsCameraModalOpen(false);
          setUrlFotoRemesa(photoUrl);
          setValue("linkPDFRemesa", photoUrl);
        }}
      />
    </Dialog>
  );
};
