import { View, Text } from 'react-native'
import React, { FC } from 'react'
import { Input, InputProps, Label, YStack } from 'tamagui'



const PrimaryInput: FC<InputProps> = ({...props}) => {
  return (
    <YStack>
        <Input
            h={60}
            placeholderTextColor={'gray'}
            fontSize={17}
            {...props} 
        />
    </YStack>
  )
}

export default PrimaryInput