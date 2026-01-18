import { Check } from "@tamagui/lucide-icons";
import { Checkbox, CheckboxProps, Label, XStack } from "tamagui";

export const CheckboxWithLabel = ({
  size,
  label,
  ...checkboxProps
}: CheckboxProps & { label: string }) => {
  const id = `checkbox-${(size || "").toString().slice(1)}`;
  return (
    <XStack width={300} alignItems="center" gap="$4" >
      <Checkbox id={id} size={size} {...checkboxProps}>
        <Checkbox.Indicator>
          <Check />
        </Checkbox.Indicator>
      </Checkbox>

      <Label size={size} htmlFor={id}>
        {label}
      </Label>
    </XStack>
  );
};