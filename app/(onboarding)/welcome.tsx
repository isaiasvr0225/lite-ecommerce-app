import {
  BackgroundWrapper,
  CarryLogo,
} from "@presentation/components/molecules";
import {
  Text,
  H6,
  Image,
  Stack,
  XStack,
  YStack,
  H1,
  H2,
  H5,
  Button,
  ScrollView,
  View,
} from "tamagui";
import { PrimaryButton } from "@presentation/components/templates/button";
import { Link, router } from "expo-router";
import { s } from "react-native-wind";
import { H4 } from "tamagui";
import { useRef, useState } from "react";
import { Animated, StyleSheet } from "react-native";
import { BookCheck, FileVideo, HeartHandshake, Truck } from "@tamagui/lucide-icons";

const Welcome = ({}) => {
  const animatedValues = {
    topAnimation: useRef(new Animated.Value(-50)).current,
    bottomAnimation: useRef(new Animated.Value(50)).current,
    scale: useRef(new Animated.Value(0)).current,
  };

  const { topAnimation, bottomAnimation, scale } = animatedValues;

  const [active, setActive] = useState(0);

  const onSlide = ({ nativeEvent }) => {
    let slide = Math.ceil(
      nativeEvent.contentOffset.x / nativeEvent.layoutMeasurement.width
    );
    setActive(slide);
  };

  return (
    <BackgroundWrapper>
      <YStack height={"75%"} style={s`flex flex-col justify-center gap-y-6`}>
        {/* <CarryLogo  marginTop={'$8'}></CarryLogo> */}
        <View style={styles.container}>
          <ScrollView
            onMomentumScrollEnd={onSlide}
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            horizontal={true}
          >
            {carruselInfo.map((x, i) => (
              <YStack
                width={400}
                key={x.id}
              >

               <XStack
                  backgroundColor={"$main_brand"}
                  borderRadius={100}
                  style={s`flex flex-row  items-center justify-center self-center rounded-full h-32 w-32 mt-8`}
                >
                   {/* <XStack
                  marginTop={"0"}
                  style={s`flex flex-row items-center justify-center bg-red-200 rounded-full h-24 w-24 `}
                >
                  <Truck color={'white'} size={60}/>
                </XStack>  */}
                  {x.icon}
                </XStack>
                <H1
                  color={"rgb(17 24 39)"}
                  fontFamily="$body"
                  textAlign="center"
                  width={"100%"}
                  style={s`self-center text-2xl font-bold text-gray-800 mt-8 text-center font-sans`}
                >
                  {x.tittle}
                </H1>
                <H4
                  fontFamily={"$body"}
                  width={"90%"}
                  style={s`text-gray-600 text-lg mt-2 text-center self-center`}
                >
                  {x.subtitle}
                </H4>
              </YStack>
            ))}
          </ScrollView>
        </View>
      </YStack>
      <YStack>
        <View style={styles.paginationContent}>
          {carruselInfo.map((x, i) => (
            <Animated.View
              style={[
                styles.paginationItem,
                {
                  backgroundColor: i === active ? "#F22F46" : "#DADADA",
                  transform: [
                    {
                      scale: scale.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, i === active ? 0.8 : 1],
                      }),
                    },
                  ],
                },
              ]}
              key={x.id}
            />
          ))}
        </View>
        <PrimaryButton
          alignSelf={"center"}
          width={"90%"}
          backgroundColor={"#F22F46"}
          style={s`rounded-lg text-white`}
          fontWeight={"normal"}
          onPress={() => {
            router.navigate({
              pathname: "/(auth)/signin",
            });
          }}
        >
          Continuar
        </PrimaryButton>
        <H6
          display="inline"
          width={"90%"}
          fontFamily={"$body"}
          color={"black"}
          style={s`self-center block text-center text-sm mt-2`}
        >
          Al unirte a nuestra aplicación, aceptas nuestros
          <Link href={"/(auth)/signin/"} style={s`underline text-black`}>
            {" "}
            Terminos de uso{" "}
          </Link>
          y
          <Link href={"/(auth)/signin/"} style={s`underline text-black`}>
            {" "}
            Política de privacidad
          </Link>
        </H6>
      </YStack>
    </BackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    height: "60%",
    width: "100%",
    backgroundColor: "#fff",
  },
  headerContent: {
    height: "auto",
  },
  headerTitle: {
    textAlign: "center",
    color: "#383838",
    fontWeight: "bold",
  },
  imageContent: {
    height: 300,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40,
    marginBottom: 15,
  },
  footerContent: {
    height: "auto",
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  footerSubtitle: {
    fontSize: 19,
    textAlign: "center",
    color: "#383838",
    fontWeight: "300",
  },
  paginationContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 50,
    marginBottom: 40
  },
  paginationItem: {
    width: 14,
    height: 14,
    backgroundColor: "#dadada",
    borderRadius: 1.5,
    marginRight: 10,
  },
});

const carruselInfo = [
  {
    id: 1,
    tittle: "Aprende a tu propio ritmo",
    subtitle:
      "Accede a cursos de calidad y completa tus lecciones cuando y donde quieras.",
    icon: <BookCheck color={"white"} size={60} />
  },
  {
    id: 2,
    tittle: "Contenido multimedia interactivo",
    subtitle: "Disfruta de videos, ejercicios y recursos diseñados para tu aprendizaje",
    icon: <FileVideo color={"white"} size={60} />
  },
];
export default Welcome;
