import React, { useMemo } from 'react';
import { View, useWindowDimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import {divs} from "@/styles";

type Section = {
    value: number;
    color: string;
};

interface Props {
    sections: Section[];
    size?: number;
}

const MAX_ANGLE = 250;
const START_ANGLE = 35;
const STROKE_WIDTH = 40;
const HOLE_SIZE = 0.85;

export default function ArcChart({ sections, size }: Props) {
    const { width } = useWindowDimensions();

    const chartSize = useMemo(
        () => size ?? Math.min(width * 0.65, 320),
        [size, width]
    );

    const radius = chartSize / 2;
    const holeRadius = radius * HOLE_SIZE;
    const center = radius;

    const total = sections.reduce((s, v) => s + v.value, 0);

    const paths = useMemo(() => {
        let currentAngle = START_ANGLE;

        return sections.map((section, i) => {
            const angle = (section.value / total) * MAX_ANGLE;
            const endAngle = currentAngle - angle;

            const sa = (currentAngle * Math.PI) / 180;
            const ea = (endAngle * Math.PI) / 180;

            const x1 = center + radius * Math.cos(sa);
            const y1 = center + radius * Math.sin(sa);
            const x2 = center + radius * Math.cos(ea);
            const y2 = center + radius * Math.sin(ea);

            const hx1 = center + holeRadius * Math.cos(sa);
            const hy1 = center + holeRadius * Math.sin(sa);
            const hx2 = center + holeRadius * Math.cos(ea);
            const hy2 = center + holeRadius * Math.sin(ea);

            currentAngle = endAngle;

            return (
                <Path
                    key={i}
                    d={`M ${x1} ${y1}
              A ${radius} ${radius} 0 ${angle > 180 ? 1 : 0} 0 ${x2} ${y2}
              L ${hx2} ${hy2}
              A ${holeRadius} ${holeRadius} 0 ${angle > 180 ? 1 : 0} 1 ${hx1} ${hy1}
              Z`}
                    fill={section.color}
                />
            );
        });
    }, [sections, total, radius, holeRadius]);

    return (
        <View style={divs.center}>
            <Svg width={chartSize} height={chartSize}>
                {paths}
            </Svg>
        </View>
    );
}
