import { StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { View, Text } from '@/components/Themed';

export default function SleepRecommendationsScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Sleep Recommendations</Text>

            <Pressable onPress={() => router.back()}>
                <Text>Close</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 24 },
    title: { fontSize: 24, marginBottom: 24 },
});
