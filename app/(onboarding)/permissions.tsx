import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { View, Text } from '@/components/Themed';
import { Pressable } from 'react-native';

export default function PermissionsScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Permissions</Text>

            <Pressable
                style={styles.button}
                onPress={() => router.replace('/(tabs)')}
            >
                <Text style={styles.buttonText}>Finish</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 24 },
    title: { fontSize: 24, marginBottom: 32 },
    button: { padding: 16, borderRadius: 12, alignItems: 'center' },
    buttonText: { fontWeight: '600' },
});
