import React, { FC } from 'react'
import { Button, ButtonProps } from 'tamagui'

const TertiaryButton: FC<ButtonProps> = ({ ...props }) => {
  return (
    <Button
      bg={'black'}
      animation={('200ms')}
      animateOnly={['transform']}
      flex={1} bc={'$main_brand'} bw={1}
      height={70}
      br={30}
      p={10}
      gap={30}
      justifyContent='space-around'
      pressStyle={{
        scale: 0.95,
        backgroundColor: '$colorTransparent',
        bc: '$main_brand'
      }}
      {...props}
    >

    </Button>
  )
}

export default TertiaryButton