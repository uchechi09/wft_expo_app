import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './themed-text';

interface CalendarModalProps {
    visible: boolean;
    onClose: () => void;
}

interface ForecastDay {
    date: string;
    day: string;
    temperature: number;
    condition: string;
    icon: string;
}

const FORECAST_DATA: ForecastDay[] = [
    { date: '21', day: 'Today', temperature: 28, condition: 'Partly Cloudy', icon: 'partly-sunny' },
    { date: '22', day: 'Tue', temperature: 29, condition: 'Sunny', icon: 'sunny' },
    { date: '23', day: 'Wed', temperature: 27, condition: 'Rainy', icon: 'rainy' },
    { date: '24', day: 'Thu', temperature: 26, condition: 'Cloudy', icon: 'cloudy' },
    { date: '25', day: 'Fri', temperature: 28, condition: 'Partly Cloudy', icon: 'partly-sunny' },
    { date: '26', day: 'Sat', temperature: 30, condition: 'Sunny', icon: 'sunny' },
    { date: '27', day: 'Sun', temperature: 29, condition: 'Sunny', icon: 'sunny' },
];

export function CalendarModal({ visible, onClose }: CalendarModalProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const [selectedDate, setSelectedDate] = useState('21');

    const handleDateSelect = (date: string) => {
        setSelectedDate(date);
    };

    const selectedForecast = FORECAST_DATA.find(day => day.date === selectedDate);

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                {/* Backdrop */}
                <TouchableOpacity
                    style={styles.backdrop}
                    activeOpacity={1}
                    onPress={onClose}
                />

                {/* Modal Content */}
                <View style={[styles.modalContent, { backgroundColor: Colors[colorScheme].background }]}>
                    {/* Header */}
                    <View style={styles.header}>
                        <View>
                            <ThemedText type="title" style={styles.title}>Weather Calendar</ThemedText>
                            <ThemedText style={[styles.subtitle, { color: Colors[colorScheme].secondaryText }]}>
                                7-Day Forecast
                            </ThemedText>
                        </View>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close-circle" size={32} color={Colors[colorScheme].icon} />
                        </TouchableOpacity>
                    </View>

                    {/* Calendar Grid */}
                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View style={styles.calendarGrid}>
                            {FORECAST_DATA.map((day) => {
                                const isSelected = day.date === selectedDate;
                                return (
                                    <TouchableOpacity
                                        key={day.date}
                                        style={[
                                            styles.dayCard,
                                            {
                                                backgroundColor: isSelected
                                                    ? Colors[colorScheme].accent
                                                    : Colors[colorScheme].card,
                                            },
                                        ]}
                                        onPress={() => handleDateSelect(day.date)}
                                    >
                                        <ThemedText
                                            style={[
                                                styles.dayName,
                                                { color: isSelected ? '#FFFFFF' : Colors[colorScheme].secondaryText },
                                            ]}
                                        >
                                            {day.day}
                                        </ThemedText>
                                        <ThemedText
                                            style={[
                                                styles.dayDate,
                                                { color: isSelected ? '#FFFFFF' : Colors[colorScheme].text },
                                            ]}
                                        >
                                            {day.date}
                                        </ThemedText>
                                        <Ionicons
                                            name={day.icon as any}
                                            size={32}
                                            color={isSelected ? '#FFFFFF' : Colors[colorScheme].accent}
                                            style={styles.dayIcon}
                                        />
                                        <ThemedText
                                            style={[
                                                styles.dayTemp,
                                                { color: isSelected ? '#FFFFFF' : Colors[colorScheme].text },
                                            ]}
                                        >
                                            {day.temperature}°
                                        </ThemedText>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        {/* Selected Day Details */}
                        {selectedForecast && (
                            <View style={[styles.detailsCard, { backgroundColor: Colors[colorScheme].card }]}>
                                <ThemedText style={styles.detailsTitle}>Forecast Details</ThemedText>
                                <View style={styles.detailsContent}>
                                    <View style={styles.detailRow}>
                                        <Ionicons name="calendar" size={20} color={Colors[colorScheme].accent} />
                                        <ThemedText style={styles.detailLabel}>Date:</ThemedText>
                                        <ThemedText style={styles.detailValue}>
                                            {selectedForecast.day}, Jan {selectedForecast.date}
                                        </ThemedText>
                                    </View>
                                    <View style={styles.detailRow}>
                                        <Ionicons name="thermometer" size={20} color={Colors[colorScheme].accent} />
                                        <ThemedText style={styles.detailLabel}>Temperature:</ThemedText>
                                        <ThemedText style={styles.detailValue}>{selectedForecast.temperature}°C</ThemedText>
                                    </View>
                                    <View style={styles.detailRow}>
                                        <Ionicons name={selectedForecast.icon as any} size={20} color={Colors[colorScheme].accent} />
                                        <ThemedText style={styles.detailLabel}>Condition:</ThemedText>
                                        <ThemedText style={styles.detailValue}>{selectedForecast.condition}</ThemedText>
                                    </View>
                                </View>
                            </View>
                        )}
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    backdrop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    modalContent: {
        width: '90%',
        maxWidth: 400,
        maxHeight: '80%',
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
    },
    closeButton: {
        padding: 4,
    },
    calendarGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 20,
    },
    dayCard: {
        width: '30%',
        aspectRatio: 0.8,
        borderRadius: 12,
        padding: 12,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    dayName: {
        fontSize: 12,
        fontWeight: '500',
    },
    dayDate: {
        fontSize: 20,
        fontWeight: '700',
    },
    dayIcon: {
        marginVertical: 4,
    },
    dayTemp: {
        fontSize: 16,
        fontWeight: '600',
    },
    detailsCard: {
        borderRadius: 12,
        padding: 16,
    },
    detailsTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 16,
    },
    detailsContent: {
        gap: 12,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    detailLabel: {
        fontSize: 14,
        fontWeight: '500',
        flex: 1,
    },
    detailValue: {
        fontSize: 14,
        fontWeight: '600',
    },
});
