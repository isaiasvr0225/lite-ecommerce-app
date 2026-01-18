import { useSaveImage } from "@presentation/custom-hooks/useSaveImage";
import {
  Check,
  CheckCircle2,
  Flashlight,
  MinusCircle,
  Repeat,
  X,
} from "@tamagui/lucide-icons";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import { createRef, useRef, useState, useEffect } from "react";
import {
  Button,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { s } from "react-native-wind";
import { Image, Stack, YStack, XStack, View, Text } from "tamagui";
import AsyncStorage from "@react-native-async-storage/async-storage";
import useServicePhotosStore from "src/aplication/stores/service-photos-store";
import useBookingStore from "src/aplication/stores/booking-store";
import { UserLoggedModel } from "src/model/UserLoggedModel";

export default function CameraComponent({ onXIconPress, onSaveBtnPress }) {
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const [pictureData, setPictureData] = useState<any>(null);
  const [isPreviewPictureVisible, setIsPreviewPictureVisible] = useState(false);

  const ref = useRef<CameraView>(null);

  const takePicture = async () => {
    if (ref.current) {
      const options = { quality: 0.5, base64: true };
      const data = await ref.current.takePictureAsync(options);
      setPictureData(data);
      setIsPreviewPictureVisible(true);
    }
  };


  return (
    <View style={{ width: "100%", height: "100%", backgroundColor: "black" }}>
      {!isPreviewPictureVisible ? (
        <View style={styles.container}>
          <SafeAreaView style={styles.safeArea}>
            <CameraView style={styles.camera} ref={ref} facing={facing}>
              <View style={styles.buttonContainer}>
                <TouchableOpacity style={s`h-16 self-center mt-6`} onPress={onXIconPress}>
                  <X size={60} color={"white"}></X>
                </TouchableOpacity>
                <TouchableOpacity
                  style={s`h-32 bg-black self-center mt-2`}
                  onPress={takePicture}
                >
                  <YStack>
                    <Text style={styles.text}>FOTO</Text>
                    <Stack
                      style={s`flex flex-row justify-center h-20 w-20 border-red bg-white self-center rounded-full`}
                    >
                      <Stack
                        style={s`h-16 w-16 bg-white border-rose-500 border-4 self-center rounded-full`}
                      ></Stack>
                    </Stack>
                  </YStack>
                </TouchableOpacity>
                <TouchableOpacity style={s`h-16 self-center mt-12`}>
                  <Flashlight size={40} color={"white"}></Flashlight>
                </TouchableOpacity>
              </View>
            </CameraView>
          </SafeAreaView>
        </View>
      ) : (
        <PicturePreview
          picture={pictureData}
          onRepeatBtnPress={() => setIsPreviewPictureVisible(false)}
          onSaveBtnPress={(savedImageUrl: string) => {
            onSaveBtnPress(savedImageUrl); // Devuelve la URL guardada
            setIsPreviewPictureVisible(false);
          }}
        />
      )}
    </View>
  );
}


const PicturePreview = ({ picture, onRepeatBtnPress, onSaveBtnPress }) => {
  const [userLoggedDoc, setUserLoggedDoc] = useState<number>(0);
  const { setServicePhotosInfo } = useServicePhotosStore();

  useEffect(() => {
    const fetchUserInfo = async () => {
      const userLoggedInfo: UserLoggedModel = JSON.parse(
        String(await AsyncStorage.getItem("userLoggedInfo"))
      );
      setUserLoggedDoc(userLoggedInfo.documentNumber);
    };
    fetchUserInfo();
  }, []);

  const onSavePictureBtnPress = async () => {
    onSaveBtnPress(picture.uri); // Devuelve la URL al componente padre
  };

  return (
    <SafeAreaView
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      <ImageBackground
        source={{ uri: picture && picture.uri }}
        style={{
          width: "100%",
          height: "80%",
        }}
      />
      <XStack
        width={"100%"}
        justifyContent="space-evenly"
        marginBottom={20}
        position="relative"
        bottom={-30}
      >
        <TouchableOpacity 
          onPress={onRepeatBtnPress}>
          <XStack>
            <Repeat color={"white"} marginRight={6} />
            <Text color={"white"}>Repetir foto</Text>
          </XStack>
        </TouchableOpacity>
        <TouchableOpacity onPress={ onSavePictureBtnPress }>
          <XStack>
            <Check color={"white"} marginRight={6} />
            <Text color={"white"}>Guardar</Text>
          </XStack>
        </TouchableOpacity>
      </XStack>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
    flexDirection: "row",
    height: "100%",
    width: "100%",
    marginTop: 10,
  },
  safeArea: {
    flexDirection: "row",
    alignSelf: "flex-end",
    height: "100%",
    width: "100%",
    marginTop: 30,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "black",
    alignSelf: "flex-end",
    width: "100%",
    height: "20%",
  },
  button: {
    flex: 1,
    alignSelf: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#da0f32",
    textAlign: "center",
    marginBottom: 6,
  },
});
