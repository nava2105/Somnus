import { StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { View, Text } from '@/components/Themed';

export default function NightGraphScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Night Graph</Text>

            <Pressable style={styles.card} onPress={() => router.push('/(modals)/monthly-graph')}>
                <Text>View Monthly Graph</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 24 },
    title: { fontSize: 24, marginBottom: 24 },
    card: { padding: 20, borderRadius: 16 },
});
