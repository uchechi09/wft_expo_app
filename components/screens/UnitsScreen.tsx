import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '../themed-text';

interface UnitsScreenProps {
    onBack: () => void;
}

type TemperatureUnit = 'celsius' | 'fahrenheit';
type WindUnit = 'kmh' | 'mph' | 'ms';
type PressureUnit = 'hpa' | 'inhg' | 'mmhg';

export function UnitsScreen({ onBack }: UnitsScreenProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const [temperature, setTemperature] = useState<TemperatureUnit>('celsius');
    const [wind, setWind] = useState<WindUnit>('kmh');
    const [pressure, setPressure] = useState<PressureUnit>('hpa');

    const renderOption = (
        label: string,
        value: string,
        isSelected: boolean,
        onSelect: () => void
    ) => (
        <TouchableOpacity
            style={[
                styles.optionCard,
                {
                    backgroundColor: isSelected
                        ? Colors[colorScheme].accent
                        : Colors[colorScheme].card,
                },
            ]}
            onPress={onSelect}
        >
            <ThemedText
                style={[
                    styles.optionText,
                    { color: isSelected ? '#FFFFFF' : Colors[colorScheme].text },
                ]}
            >
                {label}
            </ThemedText>
            {isSelected && <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />}
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors[colorScheme].text} />
                </TouchableOpacity>
                <ThemedText type="title" style={styles.title}>Units</ThemedText>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Temperature */}
                <ThemedText style={[styles.sectionTitle, { color: Colors[colorScheme].secondaryText }]}>
                    TEMPERATURE
                </ThemedText>
                <View style={styles.optionsGrid}>
                    {renderOption('Celsius (°C)', 'celsius', temperature === 'celsius', () => setTemperature('celsius'))}
                    {renderOption('Fahrenheit (°F)', 'fahrenheit', temperature === 'fahrenheit', () => setTemperature('fahrenheit'))}
                </View>

                {/* Wind Speed */}
                <ThemedText style={[styles.sectionTitle, { color: Colors[colorScheme].secondaryText }]}>
                    WIND SPEED
                </ThemedText>
                <View style={styles.optionsGrid}>
                    {renderOption('km/h', 'kmh', wind === 'kmh', () => setWind('kmh'))}
                    {renderOption('mph', 'mph', wind === 'mph', () => setWind('mph'))}
                    {renderOption('m/s', 'ms', wind === 'ms', () => setWind('ms'))}
                </View>

                {/* Pressure */}
                <ThemedText style={[styles.sectionTitle, { color: Colors[colorScheme].secondaryText }]}>
                    PRESSURE
                </ThemedText>
                <View style={styles.optionsGrid}>
                    {renderOption('hPa', 'hpa', pressure === 'hpa', () => setPressure('hpa'))}
                    {renderOption('inHg', 'inhg', pressure === 'inhg', () => setPressure('inhg'))}
                    {renderOption('mmHg', 'mmhg', pressure === 'mmhg', () => setPressure('mmhg'))}
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 20,
    },
    backButton: {
        padding: 4,
    },
    title: {
        fontSize: 20,
    },
    placeholder: {
        width: 32,
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '600',
        marginTop: 24,
        marginBottom: 12,
        letterSpacing: 0.5,
    },
    optionsGrid: {
        gap: 8,
    },
    optionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 12,
    },
    optionText: {
        fontSize: 16,
        fontWeight: '500',
    },
});
