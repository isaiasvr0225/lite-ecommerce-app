import { BackgroundWrapper } from "@presentation/components/molecules";
import PrimaryButton from "@presentation/components/templates/button/primary_button";
import { PrimaryInput } from "@presentation/components/templates/input";
import { ArrowLeft } from "@tamagui/lucide-icons";
import { router } from "expo-router";
import React from "react";
import { KeyboardAvoidingView } from "react-native";
import { s } from "react-native-wind";
import { H3, H4, Image, Text, XStack, YStack } from "tamagui";
import { View } from "tamagui";

const ChangePassword = () => {
  return (
    <KeyboardAvoidingView style={{ backgroundColor: "white", flex: 1 }}>
      <BackgroundWrapper>
        <YStack
          marginHorizontal={15}
          height={"100%"}
          justifyContent="space-around"
        >
          <XStack>
            <ArrowLeft
              alignSelf="center"
              onPress={() => router.back()}
              w={50}
            />
            <H3
              alignSelf="center"
              fontFamily={"$body"}
              fontWeight={"bold"}
              paddingLeft={30}
            >
              Cambiar mi contraseña
            </H3>
          </XStack>
          <H4
            fontFamily={"$body"}
            width={"90%"}
            style={s`text-gray-600 text-center text-base pb-10 self-center`}
          >
            Ingresa la contraseña actual y luego la contraseña nueva que quieras establecer. Esta debe tener entre 8 y 16 caracteres e inluir al menos: 1 número, 1 letra mayúscula y 1 signo.
          </H4>

          <PrimaryInput
            alignSelf="center"
            width={'90%'}
            maxWidth={"100%"}
            placeholder={"Contraseña actual"}
            secureTextEntry
          />
          <PrimaryInput
            alignSelf="center"
            width={'90%'}
            maxWidth={"100%"}
            placeholder={"Contraseña nueva"}
            secureTextEntry
          />
          <PrimaryButton
            color={"white"}
            width={"90%"}
            alignSelf="center"
            style={s`rounded-lg mb-6 text-white`}
            onPress={() => {
              router.navigate({
                pathname: "/(auth)/signin/allow-gps",
              });
            }}
          >
            Continuar
          </PrimaryButton>
        </YStack>
      </BackgroundWrapper>
    </KeyboardAvoidingView>
  );
};

export default ChangePassword;
