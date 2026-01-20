import { useWindowDimensions } from 'react-native';
import { View, Text } from '@/components/Themed';
import SleepStartButton from '@/components/SleepStartButton';
import SleepSummary from '@/components/SleepSummary';
import WeeklySleepChart from '@/components/WeeklySleepChart';
import BodyActionLink from "@/components/BodyActionLink";
import {divs, typography} from "@/styles";

export default function HomeScreen() {
    const { width } = useWindowDimensions();
    const buttonSize = Math.min(width * 0.25, 140);

    return (
        <View style={divs.container}>
            <Text style={typography.titleL}>Home</Text>

            <BodyActionLink href={'/(modals)/sleep-recommendations'} label={"Recommendations"} iconName={"list"}/>

            <SleepSummary />

            <SleepStartButton size={buttonSize} />
            
            <BodyActionLink href={'/(modals)/music-recommendations'} label={"Trouble sleeping"} iconName={"eye-slash"} position={"left"}/>

            <WeeklySleepChart />
        </View>
    );
}
