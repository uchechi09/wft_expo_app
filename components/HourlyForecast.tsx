import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';

interface ForecastData {
    time: string;
    temp: number;
    icon: any; // Using local images or icons
    active?: boolean;
}

const HOURLY_DATA: ForecastData[] = [
    { time: 'Now', temp: 29, icon: require('@/assets/images/weather-hero.png'), active: true },
    { time: '5pm', temp: 28, icon: require('@/assets/images/weather-hero.png') },
    { time: '6pm', temp: 28, icon: require('@/assets/images/weather-hero.png') },
    { time: '7pm', temp: 27, icon: require('@/assets/images/weather-hero.png') },
    { time: '8pm', temp: 26, icon: require('@/assets/images/weather-hero.png') },
];

export function HourlyForecast() {
    const colorScheme = useColorScheme() ?? 'light';

    return (
        <View style={styles.container}>
            <View style={styles.titleContainer}>
                <ThemedText type="defaultSemiBold" style={styles.title}>
                    Hourly Forecast
                </ThemedText>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {HOURLY_DATA.map((item, index) => (
                    <View
                        key={index}
                        style={[
                            styles.card,
                            item.active && { backgroundColor: 'rgba(255, 255, 255, 0.1)' }
                        ]}
                    >
                        <ThemedText style={styles.time}>{item.time}</ThemedText>
                        <Image source={item.icon} style={styles.smallIcon} resizeMode="contain" />
                        <ThemedText style={styles.temp}>{item.temp}°</ThemedText>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: 10,
    },
    titleContainer: {
        paddingHorizontal: 20,
        marginBottom: 15,
    },
    title: {
        fontSize: 18,
    },
    scrollContent: {
        paddingHorizontal: 15,
        paddingBottom: 20,
    },
    card: {
        width: 85,
        height: 140,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 5,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    time: {
        fontSize: 14,
        marginBottom: 10,
        opacity: 0.8,
    },
    smallIcon: {
        width: 45,
        height: 45,
        marginBottom: 10,
    },
    temp: {
        fontSize: 18,
        fontWeight: '600',
    },
});
