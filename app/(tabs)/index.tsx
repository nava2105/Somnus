import { StyleSheet, Pressable, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { View, Text } from '@/components/Themed';
import SleepStartButton from '@/components/SleepStartButton';
import SleepSummary from '@/components/SleepSummary';
import WeeklySleepChart from '@/components/WeeklySleepChart';
import BodyActionLink from "@/components/BodyActionLink";

export default function HomeScreen() {
    const { width } = useWindowDimensions();
    const buttonSize = Math.min(width * 0.25, 140);

    return (
        <View style={styles.container}>
            <BodyActionLink href={'/(modals)/sleep-recommendations'} label={"Recommendations"} iconName={"list"} position={"right"}/>

            <SleepSummary />

            <SleepStartButton size={buttonSize} />
            
            <BodyActionLink href={'/(modals)/music-recommendations'} label={"Trouble sleeping"} iconName={"eye-slash"} position={"left"}/>

            <WeeklySleepChart />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 24 },
    title: { fontSize: 26, marginBottom: 24 },
    card: { padding: 20, borderRadius: 16, marginBottom: 16 },
});
