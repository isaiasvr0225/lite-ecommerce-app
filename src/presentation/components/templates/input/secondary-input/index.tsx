import { View, Text } from "react-native";
import React, { FC } from "react";
import { Input, InputProps, Label, YStack } from "tamagui";
import { s } from "react-native-wind";

interface SecondaryInputProps extends InputProps {
  label: string;
  labelTextAlign: string;
}

const SecondaryInput: FC<SecondaryInputProps> = ({ ...props }) => {
  return (
    <YStack marginLeft={10} marginTop={6}>
      <Label textAlign={props.labelTextAlign}  fontSize={17} style={s`text-gray-900 mb-0`}>
        {props.label}
      </Label>
      <Input
        bg={"white"}
        h={65}
        placeholderTextColor={"gray"}
        fontSize={15}
        size={'$4'}
        {...props}
      />
    </YStack>
  );
};

export default SecondaryInput;
