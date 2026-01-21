import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';

interface MainHeroCardProps {
    temperature: number;
    condition: string;
}

export function MainHeroCard({ temperature, condition }: MainHeroCardProps) {
    const colorScheme = useColorScheme() ?? 'light';

    return (
        <View style={styles.container}>
            <Image
                source={require('@/assets/images/weather-hero.png')}
                style={styles.heroImage}
                resizeMode="contain"
            />

            <View style={styles.tempContainer}>
                <ThemedText style={styles.temperature}>
                    {temperature}°
                    <ThemedText style={styles.unit}>c</ThemedText>
                </ThemedText>
            </View>

            <ThemedText style={[styles.condition, { color: Colors[colorScheme].secondaryText ?? '#9BA1A6' }]}>
                {condition}
            </ThemedText>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    heroImage: {
        width: 280,
        height: 280,
    },
    tempContainer: {
        marginTop: -20,
    },
    temperature: {
        fontSize: 72,
        fontWeight: '600',
        fontFamily: 'System',
    },
    unit: {
        fontSize: 32,
        fontWeight: '400',
    },
    condition: {
        fontSize: 18,
        marginTop: 4,
    },
});
