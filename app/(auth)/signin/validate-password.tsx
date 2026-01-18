import {
  BackgroundWrapper,
  CarryLogo,
} from "@presentation/components/molecules";
import { Button, H4, H5, Input, Spinner, Text, XStack, YStack } from "tamagui";
import { H1 } from "tamagui";
import { s } from "react-native-wind";
import { PrimaryInput } from "@presentation/components/templates/input";
import { PrimaryButton } from "@presentation/components/templates/button";
import { Link, router } from "expo-router";
import { TouchableOpacity } from "react-native";
import { login } from "src/Infrastructure/api/Login";
import useCarrierStore from "src/aplication/stores/carrier-store";
import { getLoggedUserInfo } from "src/Infrastructure/api/GetLoggedUserInfo";
import { UserLoggedModel } from "src/model/UserLoggedModel";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSaveUserLoggedInfoToLocalStorage } from "@presentation/custom-hooks/useSaveUserLoggedInfoToLocalStorage";
import { getCarrierWithHisVehiclesByDocument } from "src/Infrastructure/api/GetCarrierWithHisVehiclesByDocument";
import { useSaveDefaultVehicleToLocalStorage } from "@presentation/custom-hooks/useSaveDefaultVehicleToLocalStorage";
import { useState } from "react";
import { Eye, EyeOff } from "@tamagui/lucide-icons";

const ValidatePassword = () => {
  const [passwordInputValue, setPasswordInputValue] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [loginErrorMsg, setLoginErrorMsg] = useState("");

  const { carrierInfo, setCarrierInfo } = useCarrierStore();

  const [isLoaderShown, setIsLoarderShown] = useState(false);

  const onLoginBtnPress = async () => {
    try {
      setLoginErrorMsg('');
      setIsLoarderShown(true);

      const carrierLoggedInfoResponse = await login(
        carrierInfo.phoneNumber,
        passwordInputValue
      );

      // Se obtinen los vehiculos del carrier loggeado
      const carrierWithVehiclesResponse =
        await getCarrierWithHisVehiclesByDocument(
          Number(carrierLoggedInfoResponse?.documentNumber)
        );

      //console.log(carrierWithVehiclesResponse.vehicleList[0]);

      // Se guarda la info del primer vehículo y se establece como
      // el vehiculo predeterminado para los servicios.
      useSaveDefaultVehicleToLocalStorage(
        carrierWithVehiclesResponse?.vehicleList[0]
      );

      router.navigate({
        pathname: "/(onboarding)/allow-gps",
      });

    }catch (err) {
      setLoginErrorMsg(
        "Ocurrió un error al iniciar sesión, intenta de nuevo."
      );
    } finally {
      setIsLoarderShown(false);
    }
  };

  return (
    <BackgroundWrapper>
      <YStack>
        <CarryLogo marginTop={"$8"} />
        <H1
          marginTop={"$6"}
          color={"rgb(17 24 39)"}
          fontFamily={"$body"}
          textAlign="center"
          width={"100%"}
          style={s`self-center text-xl font-bold text-gray-800 mt-8 text-center font-sans`}
        >
          Contraseña de inicio de sesión
        </H1>
        {/* <H4
          fontFamily={"$body"}
          width={"90%"}
          style={s`text-gray-600 text-lg text-center mt-1 self-center`}
        >
          Por favor, ingresa la contraseña para iniciar sesión
        </H4> */}
        <YStack marginTop={"$10"}>
          <XStack
            alignSelf="center"
            alignItems="center"
            borderWidth={1}
            borderColor="$gray7"
            borderRadius="$4"
            height={70}
            width={"90%"}
            padding="$2"
            backgroundColor={"$gray2"}
          >
            <Input
              borderWidth={0}
              borderRadius={0}
              flex={1}
              fontSize={17}
              secureTextEntry={!showPassword}
              placeholder="Ingresar contraseña"
              padding="$2"
              onChangeText={(value) => {
                setPasswordInputValue(value);
                setCarrierInfo({password: value});
              }}
            />
            <Button
              backgroundColor={"$gray2"}
              borderWidth={0}
              borderRadius={0}
              onPress={() => setShowPassword((prev) => !prev)}
              icon={showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            />
          </XStack>

          <H5 fontFamily={"$body"} width={'90%'} style={s`text-red-500 text-sm ml-6 mt-2`}>
            {loginErrorMsg}
          </H5>

          <Link
            href={".."}
            style={{
              fontSize: 18,
              color: "black",
              textAlign: "right",
              textDecorationLine: "underline",
              marginTop: 5,
              marginBottom: 38,
              marginRight: 28,
            }}
          >
            ¿Olvidó la contraseña?
          </Link>
          <PrimaryButton
            color={"white"}
            width={"90%"}
            alignSelf="center"
            style={s`rounded-md justify-center self-center mb-6 text-white`}
            onPress={onLoginBtnPress}
          >
            {isLoaderShown ? "Iniciando sesión" : "Iniciar sesión"}{" "}
            {isLoaderShown && <Spinner color={"white"} size="small" />}
          </PrimaryButton>
        </YStack>
      </YStack>
    </BackgroundWrapper>
  );
};

export default ValidatePassword;
