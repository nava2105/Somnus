import { Tabs } from 'expo-router';

export default function TabsLayout() {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen name="night-graph" options={{ title: 'Graph' }} />
            <Tabs.Screen name="index" options={{ title: 'Home' }} />
            <Tabs.Screen name="configurations" options={{ title: 'Settings' }} />
        </Tabs>
    );
}
