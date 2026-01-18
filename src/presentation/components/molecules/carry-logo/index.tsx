import { FC } from "react"
import { Image, Text, YStack, YStackProps } from "tamagui"

const CarryLogo: FC<YStackProps> = ( {...props}) => {
    return (
        <YStack {...props}>
        <Image
          alignSelf={"center"}
          marginTop={5}
          width={60}
          height={60}
          source={require("@presentation/assets/images/brand/carry-logo.png")}
        />
        <Text
          paddingLeft={"$2"}
          textAlign="center"
          fontWeight={"bold"}
          color={"$main_brand"}
        >
          CARRY
        </Text>
      </YStack>
    )
  }
  
  export default CarryLogo