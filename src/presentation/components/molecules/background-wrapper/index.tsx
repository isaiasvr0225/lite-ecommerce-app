import { FC, ReactNode } from 'react'
import { View, ViewProps } from 'tamagui'

interface BackgroundProps extends ViewProps {
  children: ReactNode;
}

const BackgroundWrapper: FC<BackgroundProps> = ({children, ...props}) => {
  return (
    <View bg={'white'} flex={1} {...props}>
      {children}
    </View>
  )
}

export default BackgroundWrapper