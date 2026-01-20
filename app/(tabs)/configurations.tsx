import { StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { View, Text } from '@/components/Themed';
import {typography} from "@/styles";

export default function ConfigurationsScreen() {
    return (
        <View style={styles.container}>
            <Text style={typography.titleL}>Settings</Text>

            <Pressable
                style={styles.card}
                onPress={() =>
                    router.push({
                        pathname: '/(onboarding)/times',
                        params: { from: 'settings' },
                    })
                }
            >
                <Text>Edit Sleep Times</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 24 },
    title: { fontSize: 24, marginBottom: 24 },
    card: { padding: 20, borderRadius: 16 },
});
