import { KeyboardAvoidingView, Platform } from "react-native";
import {
  BackgroundWrapper,
  CarryLogo,
} from "@presentation/components/molecules";
import {
  H2,
  H4,
  H5,
  ScrollView,
  SelectProps,
  Spinner,
  Text,
  XStack,
  YStack,
} from "tamagui";
import { PrimaryInput } from "@presentation/components/templates/input";
import { PrimaryButton } from "@presentation/components/templates/button";
import { Link, router } from "expo-router";
import { s } from "react-native-wind";
import { Image } from "tamagui";
import localImages from "@presentation/assets/images";
import useCarrierStore from "src/aplication/stores/carrier-store";
import { sendOTPCodeService } from "src/aplication/services/SendOTPCodeService";
import { useState } from "react";
// Ejemplo de uso con React Hook Form
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Crear el esquema de Zod
const schema = z.object({
  phone: z
    .string()
    .regex(/^3\d{9}$/, {
      message: "Debe ser un número válido.",
    }),
});

const SignIn = (props: SelectProps) => {
  const { carrierInfo, setCarrierInfo } = useCarrierStore();
  const [mustSendBtnChangeContent, setMustSendBtnChangeContent] =
    useState(false);

  const {
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    console.log(data);
    setMustSendBtnChangeContent(true);
    //await sendOTPCodeService(carrierInfo.phoneNumber);

    router.navigate({
      pathname: "/(auth)/signin/validate-otp-code",
    });

    setMustSendBtnChangeContent(false);
  };

  return (
    <BackgroundWrapper>
      <ScrollView
        height={"80%"}
        gap={10}
        mx={20}
        showsVerticalScrollIndicator={false}
      >
        <Image
          marginTop={40}
          height={160}
          width={145}
          source={localImages.brand.login2FALogo}
          alignSelf="center"
        />
        <H2
          color={"black"}
          fontFamily={"$body"}
          fontWeight={"bold"}
          style={s`self-center text-2xl font-bold text-gray-800 mt-4 text-center font-sans`}
        >
          Introduce tu número de teléfono
        </H2>
        <H4
          fontFamily={"$body"}
          width={"90%"}
          style={s`text-gray-600 text-lg mt-1 mb-12 text-center self-center`}
        >
          Te enviaremos un código para verificar tu teléfono
        </H4>
        <XStack alignSelf="center" width={"95%"} gap={8}>
          <XStack
            backgroundColor={"$gray2"}
            style={s`border-2 border-gray-100 rounded-lg px-2`}
          >
            <Image
              alignSelf="center"
              source={require("@presentation/assets/images/brand/col-flag.png")}
            />
            <Text style={s`self-center text-lg text-gray-500`}>+57</Text>
          </XStack>
          <PrimaryInput
            width={250}
            placeholder={"Número de teléfono"}
            textContentType="telephoneNumber"
            keyboardType="phone-pad"
            onChangeText={(value) => {
              setCarrierInfo({ phoneNumber: value })
              setValue('phone', value);
            }}
          />
        </XStack>
        {errors.phone && (
          <H5 fontFamily={"$body"} style={s`text-red-600 text-sm mt-2 ml-4`}>
            Debe ser un número de teléfono válido
          </H5>
        )}
      </ScrollView>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <PrimaryButton
          color={"white"}
          width={"90%"}
          style={s`rounded-lg self-center my-4 mt-12 text-white`}
          onPress={handleSubmit(onSubmit)}
        >
          <Text color={"white"} fontWeight={"bold"}>
            {mustSendBtnChangeContent ? "Enviando..." : "Enviar código"}
          </Text>
          {mustSendBtnChangeContent && <Spinner color={"white"} size="small" />}
        </PrimaryButton>
      </KeyboardAvoidingView>
    </BackgroundWrapper>
  );
};

export default SignIn;
