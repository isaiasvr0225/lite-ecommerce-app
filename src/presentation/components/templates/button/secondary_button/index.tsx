import React, { FC } from 'react'
import { Button, ButtonProps } from 'tamagui'
import { s } from "react-native-wind";

const SecondaryButton: FC<ButtonProps> = ({ ...props }) => {
  return (
    <Button
      backgroundColor={"#faf4f4"}
      backgroundColor={"#faf4f4"}
      color={"#da0f32"}
      fontFamily={'$body'}
      letterSpacing={1}
      alignItems='center'
      animation={('200ms')}
      animateOnly={['transform']}
      height={60}
      p={10}
      gap={8}
      pressStyle={{
        scale: 0.95,
        backgroundColor: '$4c4c4c',
      }}
      style={s`rounded-xl`}
      {...props}
    >

    </Button>
  )
}

export default SecondaryButton