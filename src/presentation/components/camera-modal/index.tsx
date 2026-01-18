import CameraComponent from "@presentation/components/templates/camera";
import SelectList from "@presentation/components/templates/select-list";
import { X } from "@tamagui/lucide-icons";
import { useEffect } from "react";
import { Alert } from "react-native";
import { s } from "react-native-wind";
import {
  Adapt,
  Button,
  Dialog,
  Label,
  Sheet,
  TextArea,
  Unspaced,
  YStack,
} from "tamagui";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";

const CameraModal = (props: {
  isOpen: boolean;
  onXIconPress: () => void;
  onSaveBtnPress: (photoUrl: string) => void;
}) => {
  const [permission, requestPermission] = useCameraPermissions();

  //Pedir permisos de camara
  useEffect(() => {
    (async () => {
      const { status } = await requestPermission();
      if(status !== "granted") {
        Alert.alert("Permisos de cámara denegados", "Se requiere permisos para acceder a la camara");
        await requestPermission();
      }
    })();
  }, []);


  return (
    <Dialog modal open={props.isOpen}>
      <Adapt when="sm" platform="touch">
        <Sheet
          animation="quick"
          //zIndex={3000000}
          snapPoints={[100]}
          modal
          dismissOnOverlayPress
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
        <Dialog.Content
          //bordered
          //elevate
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
          backgroundColor={"black"}
        >
          <YStack marginVertical={20}>
            <CameraComponent
              onXIconPress={props.onXIconPress}
              onSaveBtnPress={(photoUrl: string) => {
                props.onSaveBtnPress(photoUrl);
                
              }}
            />
          </YStack>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog>
  );
};

export default CameraModal;
