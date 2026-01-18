import { useEffect, useRef, useState } from "react"
import { YStack, Text, Input, Button, Card, Separator, XStack, ScrollView } from "tamagui"
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { X, Plus } from "@tamagui/lucide-icons"
import useBookingStore from "~/src/aplication/stores/booking-store"
import { MotorizedServiceRoute } from "~/src/model/CreateNewBookingByMotorizedDTO"
import { useDeleteHash } from "../../custom-hooks/useDeleteHash"
import { useCurrentLocationStore } from "~/src/aplication/stores/directions-store"
import { CheckboxWithLabel } from "../checkbox-with-label"

export const SetServiceRoute = ({stopType}:{stopType: string}) => {
  const { bookingInfo, setBookingInfo } = useBookingStore();
  const {humanReadableDirection} = useCurrentLocationStore();
  const [directionList, setDirectionList] = useState<string[]>([""])
  const [toBeDoneDescriptionList, setToBeDoneDescriptionList] = useState<string[]>([""])
  const insets = useSafeAreaInsets();
  const placesAutocompleteRef = useRef<any>();


  useEffect(() => {
    if (bookingInfo.serviceType.includes('Por tiempo')) return

    const newServiceRouteList: MotorizedServiceRoute[] = directionList.map((direction, index) => ({
      id: index + 1,
      direction,
      city: "Bogota",
      stopType: index === 0 ? 'Origen' : stopType,
      description: toBeDoneDescriptionList[index] || "",
    }))

    setBookingInfo({ serviceRouteList: newServiceRouteList })
  }, [directionList, toBeDoneDescriptionList])

  const addDirection = () => {
    if (directionList.length < 10) {
      setDirectionList([...directionList, ""])
    }
  }

  const removeDirection = (index: number) => {
    const newList = [...directionList]
    newList.splice(index, 1)
    setDirectionList(newList)

    const newToDoList = [...toBeDoneDescriptionList]
    newToDoList.splice(index, 1)
    setToBeDoneDescriptionList(newToDoList)
  }

  const updateDirection = (index: number, value: string) => {
    const newList = [...directionList]
    newList[index] = value
    setDirectionList(newList)
  }

  const updateToBeDone = (index: number, value: string) => {
    const newList = [...toBeDoneDescriptionList]
    newList[index] = value
    setToBeDoneDescriptionList(newList)
  }

  return (
    <ScrollView 
      contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
      keyboardShouldPersistTaps={'always'}
      style={{width: '100%'}}
      >
      <YStack p="$4" space width={"100%"}>
        {/* <Text fontSize="$5" fontWeight="600" textAlign="center">
          Ruta de tu servicio
        </Text> */}

        {bookingInfo.serviceType === 'Por trayecto' ? (
          <Card padded width={'100%'}>
            <YStack space="$4">

              <Text>Punto de origen</Text>
              <CheckboxWithLabel
                label="Usar ubicación actual"
                size={'$5'}
                marginLeft={5}
                onCheckedChange={(value) => {
                  if (value) {
                    placesAutocompleteRef.current.setAddressText(humanReadableDirection);

                    directionList[0] = useDeleteHash(humanReadableDirection);
                  } else {
                    placesAutocompleteRef.current.setAddressText('');
                  }
                }}
              />
              <GooglePlacesAutocomplete
                ref={placesAutocompleteRef}
                placeholder="Dirección origen"
                onPress={(data, details = null) => {
                  directionList[0] = useDeleteHash(data.description)
                }}
                query={{
                  key: 'AIzaSyBzROTUofHVmLUombMasidDj3SCMPiLk7Q',
                  language: 'es',
                  region: 'co',
                }}
                styles={{
                  textInput: {
                    height: 40,
                    borderColor: '#ccc',
                    borderWidth: 1,
                    borderRadius: 8,
                    paddingHorizontal: 10,
                  },
                }}
              />
              <Input
                placeholder="¿Qué se va a hacer?"
                onChangeText={(text) => {
                  const newList = [...toBeDoneDescriptionList]
                  newList[0] = text
                  setToBeDoneDescriptionList(newList)
                }}
              />

              <Separator />
              <XStack justifyContent="space-between" alignItems="center">
                <Text>Paradas ({directionList.length - 1}/10)</Text>
                {directionList.length < 10 && (
                  <Button size="$2" icon={Plus} onPress={addDirection}>
                    Agregar parada
                  </Button>
                )}
              </XStack>

              {/* Paradas adicionales */}
              {directionList.slice(1).map((_, index) => (
                <YStack key={index} space="$3">
                  <XStack alignItems="center" space="$2" mt={10}>
                    <YStack flex={1}>
                      <GooglePlacesAutocomplete
                        placeholder={`Parada ${index + 1}`}
                        onPress={(data, details = null) => {
                          updateDirection(index + 1, useDeleteHash(data.description))
                        }}
                        query={{
                          key: 'AIzaSyBzROTUofHVmLUombMasidDj3SCMPiLk7Q',
                          language: 'es',
                          region: 'co',
                        }}
                        styles={{
                          textInput: {
                            height: 40,
                            borderColor: '#ccc',
                            borderWidth: 1,
                            borderRadius: 8,
                            paddingHorizontal: 10,
                          },
                        }}
                      />
                    </YStack>
                    <Button size="$2" icon={X} onPress={() => removeDirection(index + 1)} />
                  </XStack>
                  <Input
                    width={'88%'}
                    placeholder="¿Qué se va a hacer?"
                    onChangeText={(text) => updateToBeDone(index + 1, text)}
                  />
                  <Separator />
                </YStack>
              ))}
            </YStack>
          </Card>
        ) : (
          <YStack space="$4" alignItems="center">
            <Text textAlign="center">¿Dónde empieza el servicio?</Text>
            <GooglePlacesAutocomplete
              placeholder="Dirección origen"
              onPress={(data, details = null) => {
                directionList[0] = useDeleteHash(data.description)
              }}
              query={{
                key: 'TU_API_KEY',
                language: 'es',
                region: 'co',
              }}
              styles={{
                textInput: {
                  height: 40,
                  width: '90%',
                  borderColor: '#ccc',
                  borderWidth: 1,
                  borderRadius: 8,
                  paddingHorizontal: 10,
                  alignSelf: 'center',
                },
              }}
            />
            <Input
              width="90%"
              onChangeText={(text) => {
                setBookingInfo({
                  serviceRouteList: [{
                    id: 1,
                    direction: directionList[0],
                    city: 'Bogota',
                    description: text,
                    stopType: 'Origen',
                  }],
                })
              }}
              placeholder="Descripción de lo que se debe hacer"
            />
          </YStack>
        )}
      </YStack>
    </ScrollView>
  )
}
