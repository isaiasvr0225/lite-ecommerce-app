import { View, Text } from 'react-native'
import React, { FC } from 'react'
import { Button, ButtonProps } from 'tamagui'

const PrimaryButton: FC<ButtonProps> = ({ ...props }) => {
  return (
    <Button
      animation={('200ms')}
      animateOnly={['transform']}
      backgroundColor={'$main_brand'}
      height={60}
      br={35}
      color={"#faf4f4"}
      fontSize={15}
      fontFamily={'$body'}
      fontWeight={'700'}
      hoverStyle={{
        backgroundColor: '#282828'
      }}
      pressStyle={{
        scale: 0.95,
        backgroundColor: '#282828',
        bc: '#282828'
      }}
      {...props}
    >

    </Button>
  )
}

export default PrimaryButton