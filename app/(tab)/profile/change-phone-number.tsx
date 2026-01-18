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

const ChangePhoneNumber = () => {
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
              Cambiar número de teléfono
            </H3>
          </XStack>
          <H4
            fontFamily={"$body"}
            width={"90%"}
            style={s`text-gray-600 text-center text-base mt-2  self-center`}
          >
            Ingresa tu nuevo número de telefono, este estará asociado con tu
            cuenta.
          </H4>
          <XStack alignItems="center" width={"100%"} marginHorizontal={24}>
            <XStack>
              <Image
                source={require("@presentation/assets/images/brand/col-flag.png")}
              />
              <Text style={s`text-xl text-black ml-1 mr-6`}>+57</Text>
            </XStack>
            <PrimaryInput
              keyboardType="numeric"
              width={270}
              maxWidth={"100%"}
              placeholder={"3xxxxxxxxx"}
            />
          </XStack>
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

export default ChangePhoneNumber;
