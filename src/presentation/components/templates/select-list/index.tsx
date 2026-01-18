import React, { FC } from "react";
import { Check, ChevronDown, ChevronUp } from "@tamagui/lucide-icons";

import type { FontSizeTokens, SelectProps } from "tamagui";
import {
  Adapt,
  Select,
  Sheet,
  YStack,
  Fieldset,
  getFontSize,
  Text,
} from "tamagui";

interface SelectListWithLabelProps extends SelectProps{
  items: {name: string}[];
  label: string;
  defaultVal: string;
  gap?: number;
  hasHorizontalAlign: boolean;
  paddingHorizontal?: number;
}

const SelectListWithLabel:FC<SelectListWithLabelProps> = ({...props}) => {
  return (
    <YStack>
      <Fieldset alignSelf="flex-start" paddingHorizontal={props.paddingHorizontal} gap={props.gap} horizontal={props.hasHorizontalAlign}>

        <Text color={'$gray10'} fontSize={16} width={45} justifyContent="flex-end">
          {props.label}
        </Text>


        <Select
          onValueChange={props.onValueChangeMethod}
          value={props.defaultVal}
          disablePreventBodyScroll
          size={props.size}
          {...props}
        >
          <Select.Trigger
            iconAfter={ChevronDown}
          >
            <Select.Value color={"$gray9"} placeholder="Selecciona..." />
          </Select.Trigger>

          <Adapt when="sm" platform="touch">
            <Sheet
              native={!!props.native}
              modal
              snapPoints={[30]}
              dismissOnSnapToBottom
              animationConfig={{
                type: "spring",
                damping: 20,
                mass: 1.2,
                stiffness: 250,
              }}
            >
              <Sheet.Frame>
                <Sheet.ScrollView>
                  <Adapt.Contents />
                </Sheet.ScrollView>
              </Sheet.Frame>
              <Sheet.Overlay
                animation="lazy"
                enterStyle={{ opacity: 0 }}
                exitStyle={{ opacity: 0 }}
              />
            </Sheet>
          </Adapt>

          <Select.Content zIndex={200000}>
            <Select.ScrollUpButton
              alignItems="center"
              justifyContent="center"
              position="relative"
              width="100%"
              height="$3"
            >
              <YStack zIndex={10}>
                <ChevronUp size={20} />
              </YStack>
            </Select.ScrollUpButton>

            <Select.Viewport
              // to do animations:
              // animation="quick"
              // animateOnly={['transform', 'opacity']}
              // enterStyle={{ o: 0, y: -10 }}
              // exitStyle={{ o: 0, y: 10 }}
              minWidth={200}
            >
              <Select.Group>
                <Select.Label>Selecciona...</Select.Label>
                {/* for longer lists memoizing these is useful */}
                {React.useMemo(
                  () =>
                    props.items.map((item, i) => {
                      return (
                        <Select.Item
                          index={i}
                          key={item.name}
                          value={item.name.toLowerCase()}
                        >
                          <Select.ItemText fontSize={18} size={18}>
                            {item.name}
                          </Select.ItemText>
                          <Select.ItemIndicator marginLeft="auto">
                            <Check size={16} />
                          </Select.ItemIndicator>
                        </Select.Item>
                      );
                    }),
                  [props.items]
                )}
              </Select.Group>
              {/* Native gets an extra icon */}
              {props.native && (
                <YStack
                  position="absolute"
                  right={0}
                  top={0}
                  bottom={0}
                  alignItems="center"
                  justifyContent="center"
                  width={"$4"}
                  pointerEvents="none"
                >
                  <ChevronDown
                    size={getFontSize(
                      (props.size as FontSizeTokens) ?? "$true"
                    )}
                  />
                </YStack>
              )}
            </Select.Viewport>

            <Select.ScrollDownButton
              alignItems="center"
              justifyContent="center"
              position="relative"
              width="100%"
              height="$3"
            >
              <YStack zIndex={10}>
                <ChevronDown size={20} />
              </YStack>
            </Select.ScrollDownButton>
          </Select.Content>
        </Select>
      </Fieldset>
    </YStack>
  );
};

export default SelectListWithLabel;