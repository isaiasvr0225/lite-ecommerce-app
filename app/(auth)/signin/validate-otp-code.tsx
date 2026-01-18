import { H1, H4, H5, Image, Spinner, Text, View, XStack, YStack } from "tamagui";
import { s } from "react-native-wind";
import {
  BackgroundWrapper,
  CarryLogo,
} from "@presentation/components/molecules";
import { useEffect, useRef, useState } from "react";
import { PrimaryButton } from "@presentation/components/templates/button";
import { Link, router } from "expo-router";
/* import { OTPInput } from "react-native-otp-component"; */
import { OtpInput } from "react-native-otp-entry";
import { Alert, KeyboardAvoidingView, Platform } from "react-native";
import localImages from "@presentation/assets/images";
import useCarrierStore from "src/aplication/stores/carrier-store";
import { findUserByPhoneNumber } from "src/Infrastructure/api/FindUserByPhoneNumber";
// Ejemplo de uso con React Hook Form
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Crear el esquema de Zod
const schema = z.object({
  otpCodes: z.string().min(4).max(4),
});

const ValidateUser = () => {
  const [seconds, setSeconds] = useState(5);
  const [isSendBtnActive, setIsSendBtnActive] = useState(false);
  const [mustSendBtnChangeContent, setMustSendBtnChangeContent] =
    useState(false);
  const [codes, setCodes] = useState("");
  const { carrierInfo } = useCarrierStore();

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prevTimer) => {
        const newTimer = prevTimer > 0 ? prevTimer - 1 : 0;
        return newTimer;
      });
    }, 1000);

    setIsSendBtnActive(codes.length > 0 && codes.length === 4);

    // Limpiar el intervalo cuando el componente se desmonte
    return () => clearInterval(interval);
  }, [seconds, isSendBtnActive, codes]); // Pendiente de los cambios en `seconds`

  const {
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    setMustSendBtnChangeContent(true);
    try {
      //await validateOTPCodeService(carrierInfo.phoneNumber, codes);
      const wasUserFound = await findUserByPhoneNumber(carrierInfo.phoneNumber);

      console.log({ wasUserFound });

      if (wasUserFound === "FOUND") {
        router.navigate({
          pathname: "/(auth)/signin/validate-password",
        });

        return;
      }

      router.navigate({
        pathname: "/(auth)/signup",
      });
    } catch (error) {
      Alert.alert("❌ Ha ocurrido un error", "Ocurrió un error durante la verificación, intenta de nuevo otra vez.");
    } finally {
      setMustSendBtnChangeContent(false);
    }
  };

  return (
    <BackgroundWrapper>
      <YStack height={"80%"}>
        <XStack
          marginTop={"0"}
          backgroundColor={"$main_brand"}
          style={s`flex flex-row items-center justify-center self-center rounded-full h-32 w-32 mt-6`}
        >
          <Image
            height={66}
            width={70}
            source={localImages.brand.login2FACodeLogo}
            alignSelf="center"
          />
        </XStack>

        <H1
          marginTop={"$6"}
          color={"rgb(17 24 39)"}
          fontFamily={"$body"}
          textAlign="center"
          width={"100%"}
          style={s`self-center text-2xl font-bold text-gray-800 mt-4 text-center font-sans`}
        >
          Ingresa el código
        </H1>
        <YStack>
          <H4
            fontFamily={"$body"}
            width={"90%"}
            style={s`text-gray-600 text-lg mt-2 text-center self-center`}
          >
            Hemos enviado un código de verificación al {carrierInfo.phoneNumber}
            .
          </H4>
        </YStack>
        <XStack width={"80%"} alignSelf="center" marginTop={"$8"}>
          <OtpInput
            onTextChange={(codes) => {
              setCodes(codes);
              setValue('otpCodes', codes);
            }}
            numberOfDigits={4}
            focusColor={"#F22F46"}
          />
        </XStack>
        {errors.otpCodes && (
            <H5 fontFamily={"$body"} style={s`text-red-600 text-sm mt-2 ml-10`}>
              Ingresa los 4 dígitos del código de verificación
            </H5>
          )}
        <H4
          fontFamily={"$body"}
          width={"90%"}
          style={s`text-gray-600 text-lg mt-2 text-center self-center`}
        >
          ¿No ha recibido el código? {""}
        </H4>
        <XStack alignSelf="center" gap={5}>
          <Link href={".."} style={s`text-black self-center`}>
            <H4
              fontFamily={"$body"}
              width={"90%"}
              textDecorationStyle="solid"
              style={s`underline text-lg`}
            >
              Reenviar código
            </H4>
          </Link>
          <H4 fontFamily={"$body"} style={s`text-black`}>
            o
          </H4>
          <Link href={".."} style={s`text-black self-center`}>
            <H4
              fontFamily={"$body"}
              width={"90%"}
              style={s`underline text-lg`}
            >
              Corregir número
            </H4>
          </Link>
        </XStack>
      </YStack>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <PrimaryButton
          color={"white"}
          width={"90%"}
          //disabled={!isSendBtnActive}
          style={s`rounded-lg self-center my-4 mt-12 text-white`}
          onPress={handleSubmit(onSubmit)}
        >
          <Text color={"white"} fontWeight={"bold"}>
            {mustSendBtnChangeContent ? "Verificando..." : "Verificar código"}
          </Text>

          {mustSendBtnChangeContent && <Spinner color={"white"} size="small" />}
        </PrimaryButton>
      </KeyboardAvoidingView>
    </BackgroundWrapper>
  );
};

export default ValidateUser;
