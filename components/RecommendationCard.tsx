import { View, Text, Pressable, LayoutAnimation } from 'react-native';
import { useState } from 'react';
import { FontAwesome } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import {divs, spaces, typography} from "@/styles";

type Props = {
    recommendation: any;
    pinned: boolean;
    onTogglePin: () => void;
};

export default function RecommendationCard({
                                               recommendation,
                                               pinned,
                                               onTogglePin,
                                           }: Props) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    const [expanded, setExpanded] = useState(false);

    function toggleWhy() {
        LayoutAnimation.configureNext(
            LayoutAnimation.Presets.easeInEaseOut
        );
        setExpanded((v) => !v);
    }

    return (
        <View
            style={[
                divs.recommendationsCard,
                {backgroundColor: colors.cardBackground}]}
        >
            {/* Header */}
            <View
                style={divs.recommendationsCardHeader}
            >
                <Text
                    style={[typography.cardTitle,{
                        color: colors.text,
                    }]}
                >
                    {recommendation.title}
                </Text>

                <Pressable onPress={onTogglePin}>
                    <FontAwesome
                        name={'thumb-tack'}
                        size={22}
                        color={pinned ? colors.tint : colors.secondaryText}
                        style={{
                            transform: [
                                { rotate: pinned ? '0deg' : '45deg' },
                            ],
                        }}
                    />
                </Pressable>
            </View>

            {/* Brief */}
            <Text
                style={[spaces.upSpaceMd, typography.bodyS,{
                    color: colors.secondaryText,
                }]}
            >
                {recommendation.brief_description}
            </Text>

            {/* Why */}
            <Pressable
                onPress={toggleWhy}
                style={ spaces.upSpaceMd }
            >
                <Text
                    style={[typography.link,{
                        color: colors.tint,
                    }]}
                >
                    {expanded ? 'Hide' : 'Why?'}
                </Text>
            </Pressable>

            {expanded && (
                <Text
                    style={[typography.bodyLine, spaces.upSpaceMd, typography.muted,
                        { color: colors.secondaryText,
                    }]}
                >
                    {recommendation.detailed_description}
                </Text>
            )}
        </View>
    );
}
