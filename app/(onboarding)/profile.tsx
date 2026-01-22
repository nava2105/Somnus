import { useEffect, useState } from 'react';
import { Image, Modal } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { View, Text } from '@/components/Themed';
import { ThemedButton } from '@/components/ThemedButton';
import { AvatarPicker } from '@/components/AvatarPicker';
import { AVATARS } from '@/constants/Avatars';
import { divs, spaces, typography } from '@/styles';
import { ThemedDateInput } from '@/components/ThemedDateInput';
import { getUser, saveProfile } from '@/storage/appStorage';
import { saveProfileData } from '@/api/profile';

export default function ProfileScreen() {
    const { from } = useLocalSearchParams<{ from?: string }>();
    const [userName, setUserName] = useState('User');
    const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);
    const [showAvatarPicker, setShowAvatarPicker] = useState(false);

    const [birthDate, setBirthDate] = useState('');
    const [age, setAge] = useState<number | null>(null);
    const [showConfirm, setShowConfirm] = useState(false);

    /* ───────────────────────── LOAD USER ───────────────────────── */

    useEffect(() => {
        getUser().then((user) => {
            if (user?.user_name) setUserName(user.user_name);
        });
    }, []);

    const avatarSource = AVATARS.find(a => a.key === selectedAvatar)?.source;

    /* ───────────────────────── HELPERS ───────────────────────── */

    const calculateAge = (date: string) => {
        const birth = new Date(date);
        const today = new Date();
        let years = today.getFullYear() - birth.getFullYear();
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) years--;
        return years;
    };

    const handleContinue = () => {
        if (!selectedAvatar || !birthDate) return;
        setAge(calculateAge(birthDate));
        setShowConfirm(true);
    };

    const handleConfirm = async () => {
        if (!age || !selectedAvatar) return;

        const user = await getUser();
        if (!user) return;

        await saveProfileData({
            user_id: user.user_id!,
            birth_date: birthDate,
            age,
            profile_picture: selectedAvatar,
        });

        await saveProfile({
            birth_date: birthDate,
            age,
            profile_picture: selectedAvatar,
        });

        if (from === 'settings') {
            router.back();
        } else {
            router.push('/(onboarding)/times');
        }
    };

    /* ───────────────────────── UI ───────────────────────── */

    return (
        <View style={divs.container}>
            <Text style={[typography.title, divs.centerText, spaces.spaceLg]}>
                Your profile
            </Text>

            {/* Avatar preview */}
            <View style={divs.avatarPreview}>
                {avatarSource ? (
                    <Image source={avatarSource} style={divs.avatarBig} />
                ) : (
                    <Text style={typography.muted}>No avatar selected</Text>
                )}
            </View>

            <View style={divs.centerItems}>
                <ThemedButton
                    title="Choose avatar"
                    onPress={() => setShowAvatarPicker(true)}
                />
            </View>

            {/* Birthdate */}
            <View style={spaces.spaceLg}>
                <ThemedDateInput
                    value={birthDate}
                    onChange={setBirthDate}
                    minYear={1900}
                />
            </View>

            <View style={divs.centerItems}>
                <ThemedButton
                    title= {from === 'settings' ? 'Save' : 'Continue'}
                    onPress={handleContinue}
                />
            </View>

            {/* Avatar Picker */}
            <AvatarPicker
                visible={showAvatarPicker}
                selected={selectedAvatar}
                onSelect={setSelectedAvatar}
                onClose={() => setShowAvatarPicker(false)}
            />

            {/* Confirmation Modal */}
            <Modal transparent visible={showConfirm} animationType="fade">
                <View style={divs.modalOverlay}>
                    <View style={divs.modalCard}>
                        {avatarSource && (
                            <Image source={avatarSource} style={divs.modalAvatar} />
                        )}

                        <Text style={[typography.body, spaces.spaceSm]}>
                            So <Text style={typography.subtitle}>{userName}</Text>,
                        </Text>

                        <Text style={[typography.body, spaces.spaceLg]}>
                            you are <Text style={typography.subtitle}>{age}</Text> years old
                        </Text>

                        <ThemedButton title="Confirm" onPress={handleConfirm} />
                    </View>
                </View>
            </Modal>
        </View>
    );
}
