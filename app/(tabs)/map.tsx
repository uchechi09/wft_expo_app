import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

type WeatherLayer = 'temperature' | 'precipitation' | 'wind' | 'clouds';

export default function MapScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const [activeLayer, setActiveLayer] = useState<WeatherLayer>('temperature');

    const layers: { id: WeatherLayer; label: string; icon: string }[] = [
        { id: 'temperature', label: 'Temperature', icon: 'thermometer' },
        { id: 'precipitation', label: 'Rain', icon: 'rainy' },
        { id: 'wind', label: 'Wind', icon: 'flag' },
        { id: 'clouds', label: 'Clouds', icon: 'cloudy' },
    ];

    const renderLayerButton = (layer: { id: WeatherLayer; label: string; icon: string }) => {
        const isActive = activeLayer === layer.id;
        return (
            <TouchableOpacity
                key={layer.id}
                style={[
                    styles.layerButton,
                    {
                        backgroundColor: isActive
                            ? Colors[colorScheme].accent
                            : Colors[colorScheme].card,
                    },
                ]}
                onPress={() => setActiveLayer(layer.id)}
            >
                <Ionicons
                    name={layer.icon as any}
                    size={20}
                    color={isActive ? '#FFFFFF' : Colors[colorScheme].text}
                />
                <ThemedText
                    style={[
                        styles.layerLabel,
                        { color: isActive ? '#FFFFFF' : Colors[colorScheme].text },
                    ]}
                >
                    {layer.label}
                </ThemedText>
            </TouchableOpacity>
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
            <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />

            {/* Header */}
            <View style={styles.header}>
                <ThemedText type="title" style={styles.title}>Weather Map</ThemedText>
                <TouchableOpacity style={[styles.locationButton, { backgroundColor: Colors[colorScheme].card }]}>
                    <Ionicons name="locate" size={20} color={Colors[colorScheme].accent} />
                </TouchableOpacity>
            </View>

            {/* Map Placeholder */}
            <View style={[styles.mapContainer, { backgroundColor: Colors[colorScheme].card }]}>
                <View style={styles.mapPlaceholder}>
                    <Ionicons name="map" size={80} color={Colors[colorScheme].icon} />
                    <ThemedText style={[styles.mapText, { color: Colors[colorScheme].secondaryText }]}>
                        Interactive Weather Map
                    </ThemedText>
                    <ThemedText style={[styles.mapSubtext, { color: Colors[colorScheme].secondaryText }]}>
                        Showing {activeLayer} data for Lagos, Nigeria
                    </ThemedText>
                </View>

                {/* Current Location Marker */}
                <View style={styles.markerContainer}>
                    <View style={[styles.marker, { backgroundColor: Colors[colorScheme].accent }]}>
                        <Ionicons name="location" size={24} color="#FFFFFF" />
                    </View>
                    <View style={[styles.markerInfo, { backgroundColor: Colors[colorScheme].background }]}>
                        <ThemedText style={styles.markerTemp}>29°C</ThemedText>
                        <ThemedText style={[styles.markerLocation, { color: Colors[colorScheme].secondaryText }]}>
                            Lagos
                        </ThemedText>
                    </View>
                </View>
            </View>

            {/* Layer Controls */}
            <View style={styles.controlsContainer}>
                <ThemedText style={[styles.controlsTitle, { color: Colors[colorScheme].secondaryText }]}>
                    Weather Layers
                </ThemedText>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.layersScroll}
                >
                    {layers.map(renderLayerButton)}
                </ScrollView>
            </View>

            {/* Weather Info Cards */}
            <ScrollView
                style={styles.infoContainer}
                contentContainerStyle={styles.infoContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={[styles.infoCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={styles.infoRow}>
                        <Ionicons name="water" size={20} color={Colors[colorScheme].accent} />
                        <ThemedText style={styles.infoLabel}>Humidity</ThemedText>
                    </View>
                    <ThemedText style={styles.infoValue}>78%</ThemedText>
                </View>

                <View style={[styles.infoCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={styles.infoRow}>
                        <Ionicons name="speedometer" size={20} color={Colors[colorScheme].accent} />
                        <ThemedText style={styles.infoLabel}>Pressure</ThemedText>
                    </View>
                    <ThemedText style={styles.infoValue}>1013 hPa</ThemedText>
                </View>

                <View style={[styles.infoCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={styles.infoRow}>
                        <Ionicons name="eye" size={20} color={Colors[colorScheme].accent} />
                        <ThemedText style={styles.infoLabel}>Visibility</ThemedText>
                    </View>
                    <ThemedText style={styles.infoValue}>10 km</ThemedText>
                </View>

                <View style={[styles.infoCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={styles.infoRow}>
                        <Ionicons name="compass" size={20} color={Colors[colorScheme].accent} />
                        <ThemedText style={styles.infoLabel}>Wind Direction</ThemedText>
                    </View>
                    <ThemedText style={styles.infoValue}>SW</ThemedText>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 16,
    },
    title: {
        fontSize: 28,
    },
    locationButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
    },
    mapContainer: {
        marginHorizontal: 20,
        height: 300,
        borderRadius: 16,
        overflow: 'hidden',
        position: 'relative',
    },
    mapPlaceholder: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
    },
    mapText: {
        fontSize: 18,
        fontWeight: '600',
    },
    mapSubtext: {
        fontSize: 14,
    },
    markerContainer: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: [{ translateX: -20 }, { translateY: -60 }],
        alignItems: 'center',
    },
    marker: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    markerInfo: {
        marginTop: 8,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        elevation: 3,
    },
    markerTemp: {
        fontSize: 16,
        fontWeight: '600',
    },
    markerLocation: {
        fontSize: 12,
    },
    controlsContainer: {
        marginTop: 20,
        paddingHorizontal: 20,
    },
    controlsTitle: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 12,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    layersScroll: {
        gap: 8,
        paddingBottom: 4,
    },
    layerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        gap: 8,
    },
    layerLabel: {
        fontSize: 14,
        fontWeight: '500',
    },
    infoContainer: {
        flex: 1,
        marginTop: 20,
    },
    infoContent: {
        paddingHorizontal: 20,
        paddingBottom: 100,
        gap: 12,
    },
    infoCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    infoLabel: {
        fontSize: 16,
    },
    infoValue: {
        fontSize: 18,
        fontWeight: '600',
    },
});
