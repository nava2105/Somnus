import { StyleSheet, Pressable, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { View, Text } from '@/components/Themed';
import SleepStartButton from "@/components/SleepStartButton";

export default function HomeScreen() {
    const { width } = useWindowDimensions();
    const buttonSize = Math.min(width * 0.25, 140);
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Good Evening 🌙</Text>

            <Pressable style={styles.card} onPress={() => router.push('/(modals)/sleep-recommendations')}>
                <Text>Sleep Recommendations</Text>
            </Pressable>

            <Pressable style={styles.card} onPress={() => router.push('/(modals)/music-recommendations')}>
                <Text>Music Recommendations</Text>
            </Pressable>
            <SleepStartButton size={buttonSize} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 24 },
    title: { fontSize: 26, marginBottom: 24 },
    card: { padding: 20, borderRadius: 16, marginBottom: 16 },
});
