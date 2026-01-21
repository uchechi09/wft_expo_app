import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';

interface StatItemProps {
    icon: keyof typeof Ionicons.glyphMap;
    value: string;
}

function StatItem({ icon, value }: StatItemProps) {
    const colorScheme = useColorScheme() ?? 'light';
    return (
        <View style={styles.statItem}>
            <Ionicons name={icon} size={20} color={Colors[colorScheme].accent} />
            <ThemedText style={styles.statValue}>{value}</ThemedText>
        </View>
    );
}

export function WeatherStatsBar() {
    return (
        <View style={styles.container}>
            <StatItem icon="leaf-outline" value="11km/hr" />
            <StatItem icon="water-outline" value="22%" />
            <StatItem icon="sunny-outline" value="8hr" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingVertical: 25,
        marginHorizontal: 20,
    },
    statItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    statValue: {
        fontSize: 16,
        fontWeight: '500',
    },
});
