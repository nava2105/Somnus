import { useState } from 'react';
import { router } from 'expo-router';
import { View, Text } from '@/components/Themed';
import { ThemedInput } from '@/components/ThemedInput';
import { ThemedButton } from '@/components/ThemedButton';
import { ThemedLogo } from '@/components/ThemedLogo';
import { divs, spaces, typography } from '@/styles';
import { saveUser } from '@/storage/appStorage';
import { login, register } from '@/api/auth';

export default function AuthScreen() {
    const [mode, setMode] = useState<'login' | 'register'>('login');

    const [email, setEmail] = useState('');
    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const isLogin = mode === 'login';

    const handleSubmit = async () => {
        try {
            const response = isLogin
                ? await login({ email, password })
                : await register({
                    email,
                    user_name: userName,
                    password,
                    confirm_password: confirmPassword,
                });

            await saveUser({
                user_id: response.user_id,
                user_name: response.user_name,
                email,
            });

            router.push('/(onboarding)/profile');
        } catch (err) {
            console.error('AUTH ERROR', err);
        }
    };

    return (
        <View style={divs.container}>
            {/* Logo */}
            <ThemedLogo
                lightSource={require('@/assets/logo/logo-light.png')}
                darkSource={require('@/assets/logo/logo-dark.png')}
                aspectRatio={3}
                style={spaces.spaceLg}
            />

            {/* Title */}
            <Text style={[typography.title, divs.centerText, spaces.spaceSm]}>
                {isLogin ? 'Welcome back' : 'Create your account'}
            </Text>

            <Text
                style={[
                    typography.body,
                    typography.muted,
                    divs.centerText,
                    spaces.spaceLg,
                ]}
            >
                {isLogin
                    ? 'Log in to continue improving your sleep.'
                    : 'Start tracking and improving your sleep today.'}
            </Text>

            {/* Inputs */}
            <View style={spaces.spaceMd}>
                <ThemedInput
                    placeholder="Email"
                    autoCapitalize="none"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                />
            </View>

            {!isLogin && (
                <View style={spaces.spaceMd}>
                    <ThemedInput
                        placeholder="Username"
                        value={userName}
                        onChangeText={setUserName}
                    />
                </View>
            )}

            <View style={spaces.spaceMd}>
                <ThemedInput
                    placeholder="Password"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />
            </View>

            {!isLogin && (
                <View style={spaces.spaceLg}>
                    <ThemedInput
                        placeholder="Confirm password"
                        secureTextEntry
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                    />
                </View>
            )}

            <View style={divs.centerItems}>
                {/* CTA */}
                <ThemedButton
                    title={isLogin ? 'Log In' : 'Create Account'}
                    onPress={handleSubmit}
                />

                {/* Mode switch */}
                <Text
                    style={[
                        typography.body,
                        typography.muted,
                        divs.centerText,
                        spaces.spaceLg,
                    ]}
                    onPress={() => setMode(isLogin ? 'register' : 'login')}
                >
                    {isLogin
                        ? "Don't have an account? Register"
                        : 'Already have an account? Log in'}
                </Text>
            </View>
        </View>
    );
}
