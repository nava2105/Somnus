import { Modal, StyleSheet, Pressable, Image, ScrollView } from 'react-native';
import { View, Text } from '@/components/Themed';
import { AVATARS } from '@/constants/Avatars';
import { typography } from '@/styles';

interface Props {
    visible: boolean;
    selected: string | null;
    onSelect: (key: string) => void;
    onClose: () => void;
}

export function AvatarPicker({
                                 visible,
                                 selected,
                                 onSelect,
                                 onClose,
                             }: Props) {
    return (
        <Modal visible={visible} transparent animationType="slide">
            <View style={styles.overlay}>
                <View style={styles.sheet}>
                    <Text style={[typography.title, styles.title]}>
                        Choose an avatar
                    </Text>

                    <ScrollView contentContainerStyle={styles.grid}>
                        {AVATARS.map((avatar) => {
                            const isSelected = selected === avatar.key;

                            return (
                                <Pressable
                                    key={avatar.key}
                                    onPress={() => onSelect(avatar.key)}
                                    style={[
                                        styles.avatarWrapper,
                                        isSelected && styles.avatarSelected,
                                    ]}
                                >
                                    <Image source={avatar.source} style={styles.avatar} />
                                </Pressable>
                            );
                        })}
                    </ScrollView>

                    <Pressable onPress={onClose} style={styles.close}>
                        <Text style={typography.body}>Done</Text>
                    </Pressable>
                </View>
            </View>
        </Modal>
    );
}
const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: 'transparent',
        paddingTop: 16,
        paddingBottom: 32,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: '70%',
    },
    title: {
        textAlign: 'center',
        marginBottom: 12,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    avatarWrapper: {
        width: 72,
        height: 72,
        borderRadius: 36,
        margin: 8,
        justifyContent: 'center',
        alignItems: 'center',
        opacity: 0.75,
    },
    avatarSelected: {
        opacity: 1,
        transform: [{ scale: 1.08 }],
    },
    avatar: {
        width: 52,
        height: 52,
        resizeMode: 'contain',
    },
    close: {
        alignSelf: 'center',
        marginTop: 12,
        paddingVertical: 12,
    },
});
