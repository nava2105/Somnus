import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { View, Text } from '@/components/Themed';
import {typography} from "@/styles";
import {ThemedButton} from "@/components/ThemedButton";

export default function MusicRecommendationsScreen() {
    return (
        <View style={styles.container}>
            <Text style={typography.titleL}>Music Recommendations</Text>
            <ThemedButton
                title={"Close"}
                onPress={() => router.back()}>
            </ThemedButton>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 24 },
    title: { fontSize: 24, marginBottom: 24 },
});
