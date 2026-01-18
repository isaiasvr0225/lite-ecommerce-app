import * as React from "react"
import { useWindowDimensions } from "react-native"
import Svg, { Circle } from "react-native-svg"
import { View } from "tamagui";

export function ElipseTop(props) {
    const { width } = useWindowDimensions();
    return (
        <View style={{position: 'absolute', left: 0, top: 0}}>
            <Svg
                width={width}
                height={75}
                viewBox="0 0 375 75"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                {...props}
            >
                <Circle cx={2} cy={27} r={30} stroke="#da0f32" strokeWidth={36} />
                <Circle cx={77.5} cy={-16.5} r={82.5} fill="#da0f32" />
                <Circle cx={388.5} cy={-18.5} r={90} fill="#da0f32" />
            </Svg>
        </View>
    )
}
