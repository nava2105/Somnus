import { StyleSheet } from 'react-native';
import { View, Text } from '@/components/Themed';
import { typography } from '@/styles';
import NightGraph from '@/components/NightGraph';
import BodyActionLink from '@/components/BodyActionLink';

export default function NightGraphScreen() {
    return (
        <View style={styles.container}>
            {/* Title */}
            <Text style={typography.titleL}>Night Graph</Text>

            {/* CENTER ZONE */}
            <View style={styles.centerZone}>
                <NightGraph />
            </View>

            {/* Bottom action */}
            <BodyActionLink
                href="/(modals)/monthly-graph"
                label="Monthly history"
                iconName="calendar"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
    },
    centerZone: {
        flex: 1,                    // ⬅️ takes remaining space
        justifyContent: 'center',   // ⬅️ vertical centering
        alignItems: 'center',
    },
});
