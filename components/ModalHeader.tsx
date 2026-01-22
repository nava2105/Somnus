import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { Text } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { typography } from '@/styles';
import { FontAwesome } from '@expo/vector-icons';

interface Props {
    title: string;
}

export default function ModalHeader({ title }: Props) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    return (
        <View
            style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 12,
            }}
        >
            {/* Back Button */}
            <Pressable
                onPress={() => router.back()}
                hitSlop={10}
                style={{
                    height: typography.titleL.fontSize,
                    justifyContent: 'center',
                    marginRight: 12,
                }}
            >
                <FontAwesome
                    name="chevron-left"
                    size={typography.titleL.fontSize}
                    color={colors.text}
                />
            </Pressable>

            {/* Title */}
            <Text
                style={[
                    typography.titleL,
                    {
                        color: colors.text,
                        flex: 1,
                    },
                ]}
                numberOfLines={1}
            >
                {title}
            </Text>
        </View>
    );
}
