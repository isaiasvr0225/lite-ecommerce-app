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

const ChangeEmail = () => {
  return (
    <KeyboardAvoidingView style={{ backgroundColor: "white", flex: 1 }}>
      <BackgroundWrapper>
        <YStack
          marginHorizontal={15}
          height={"50%"}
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
              Cambiar correo electrónico
            </H3>
          </XStack>
          <H4
            fontFamily={"$body"}
            width={"90%"}
            style={s`text-gray-600 text-center text-base pb-10 self-center`}
          >
            Por favor, ingresa tu correo electrónico. Te enviarémos un correo
            para verificarlo.
          </H4>

          <PrimaryInput
            alignSelf="center"
            width={'90%'}
            maxWidth={"100%"}
            placeholder={"example@mail.com"}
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

export default ChangeEmail;
