import { Tabs } from 'expo-router';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import TabBarIcon from '@/components/TabBarIcon';

export default function TabsLayout() {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: {
                    backgroundColor: colors.background,
                    borderTopWidth: 0,
                    elevation: 0,
                },
                tabBarActiveTintColor: colors.tabIconSelected,
                tabBarInactiveTintColor: colors.tabIconDefault,
            }}
        >
            <Tabs.Screen
                name="night-graph"
                options={{
                    tabBarIcon: ({ color }) => (
                        <TabBarIcon name="area-chart" color={color} />
                    ),
                }}
            />

            <Tabs.Screen
                name="index"
                options={{
                    tabBarIcon: ({ color }) => (
                        <TabBarIcon name="home" color={color} />
                    ),
                }}
            />

            <Tabs.Screen
                name="configurations"
                options={{
                    tabBarIcon: ({ color }) => (
                        <TabBarIcon name="cog" color={color} />
                    ),
                }}
            />
        </Tabs>
    );
}
