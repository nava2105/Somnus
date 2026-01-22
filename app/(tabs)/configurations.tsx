import { useEffect, useState } from 'react';
import { StyleSheet, Pressable, Image, Modal } from 'react-native';
import { router } from 'expo-router';
import { View, Text } from '@/components/Themed';
import { typography, spaces, divs } from '@/styles';
import { getUser, getProfile, clearStorage } from '@/storage/appStorage';
import { AVATARS } from '@/constants/Avatars';

export default function ConfigurationsScreen() {
    const [userName, setUserName] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [avatarKey, setAvatarKey] = useState<string | null>(null);

    const [showConfirmSignOut, setShowConfirmSignOut] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            const user = await getUser();
            const profile = await getProfile();

            if (user) {
                setUserName(user.user_name ?? '');
                setEmail(user.email ?? '');
            }

            if (profile?.profile_picture) {
                setAvatarKey(profile.profile_picture);
            }
        };

        loadData();
    }, []);

    const avatarSource = AVATARS.find(a => a.key === avatarKey)?.source;

    const handleSignOut = async () => {
        await clearStorage();
        router.replace('/(onboarding)');
    };

    return (
        <View style={styles.container}>
            <Text style={[typography.titleL, spaces.spaceLg]}>
                Settings
            </Text>

            {/* ───────────── USER CARD ───────────── */}
            <View style={styles.userRow}>
                <View style={styles.avatarWrapper}>
                    {avatarSource ? (
                        <Image source={avatarSource} style={styles.avatar} />
                    ) : (
                        <View style={styles.avatarPlaceholder} />
                    )}
                </View>

                <View style={styles.userInfo}>
                    <Text style={typography.subtitleL}>{userName}</Text>
                    <Text style={typography.muted}>{email}</Text>
                </View>
            </View>

            {/* ───────────── ACTIONS ───────────── */}
            <Pressable
                style={styles.card}
                onPress={() =>
                    router.push({
                        pathname: '/(onboarding)/profile',
                        params: { from: 'settings' },
                    })
                }
            >
                <Text>Edit profile</Text>
            </Pressable>

            <Pressable
                style={styles.card}
                onPress={() =>
                    router.push({
                        pathname: '/(onboarding)/times',
                        params: { from: 'settings' },
                    })
                }
            >
                <Text>Edit sleep times</Text>
            </Pressable>

            <Pressable
                style={[styles.card, { backgroundColor: '#66070857' }]}
                onPress={() => setShowConfirmSignOut(true)}
            >
                <Text style={{ color: '#bf0603' }}>Sign out</Text>
            </Pressable>

            {/* ───────────── SIGN OUT CONFIRMATION ───────────── */}
            <Modal transparent visible={showConfirmSignOut} animationType="fade">
                <View style={divs.modalOverlay}>
                    <View style={divs.modalCard}>
                        <Text style={[typography.body, spaces.spaceSm]}>
                            Sign out as <Text style={typography.subtitle}>{userName}</Text>?
                        </Text>

                        <Text style={[typography.muted, spaces.spaceLg]}>
                            You’ll need to log in again to access your data.
                        </Text>
                        <View style={{flexDirection: "row"}}>
                            <Pressable
                                style={[styles.card, {marginHorizontal: 20}]}
                                onPress={() => setShowConfirmSignOut(false) }
                            >
                                <Text>Cancel</Text>
                            </Pressable>
                            <Pressable
                                style={[styles.card, { backgroundColor: '#66070857' , marginHorizontal: 20}]}
                                onPress={() => handleSignOut}
                            >
                                <Text style={{ color: '#bf0603' }}>Sign out</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
    },
    userRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 32,
    },
    avatarWrapper: {
        marginRight: 16,
    },
    avatar: {
        width: 72,
        height: 72,
        borderRadius: 36,
    },
    avatarPlaceholder: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: '#ccc',
    },
    userInfo: {
        flex: 1,
    },
    card: {
        padding: 20,
        borderRadius: 16,
        marginBottom: 12,
    },
});
