import { router } from 'expo-router';
import { View, Text } from '@/components/Themed';
import { ThemedLogo } from '@/components/ThemedLogo';
import { typography, divs, spaces } from '@/styles';
import { ThemedButton } from "@/components/ThemedButton";
import { setHasSeenWelcome } from '@/storage/appStorage';

export default function WelcomeScreen() {
    const handleGetStarted = async () => {
        await setHasSeenWelcome();
        // router.push('/(onboarding)/auth');
        router.push('./(tabs)');
    };

    return (
        <View style={divs.container}>
            {/* Logo */}
            <ThemedLogo
                lightSource={require('@/assets/logo/logo-light.png')}
                darkSource={require('@/assets/logo/logo-dark.png')}
                style={divs.logo}
            />

            {/* Intro */}
            <Text style={[typography.title, divs.centerText, spaces.spaceXl]}>
                Welcome to SOMNUS
            </Text>

            <Text style={[typography.subtitle, typography.muted, divs.centerText, spaces.spaceLg]}>
                Sleep better. Feel better.
            </Text>

            {/* Benefits */}
            <View style={[divs.centerItems, spaces.spaceXl]}>
                <Text style={[typography.body, divs.centerText, spaces.spaceXs]}>
                    Track your sleep quality
                </Text>
                <Text style={[typography.body, divs.centerText, spaces.spaceXs]}>
                    Visualize your night patterns
                </Text>
                <Text style={[typography.body, divs.centerText]}>
                    Get personalized recommendations
                </Text>
            </View>

            {/* CTA */}
            <View style={[divs.centerItems, spaces.spaceXs]}>
                <ThemedButton title="Get Started" onPress={handleGetStarted} />
            </View>
        </View>
    );
}
