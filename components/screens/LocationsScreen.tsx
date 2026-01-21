import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '../themed-text';

interface LocationsScreenProps {
    onBack: () => void;
}

interface SavedLocation {
    id: string;
    city: string;
    country: string;
    isDefault: boolean;
}

const SAVED_LOCATIONS: SavedLocation[] = [
    { id: '1', city: 'Lagos', country: 'Nigeria', isDefault: true },
    { id: '2', city: 'Abuja', country: 'Nigeria', isDefault: false },
    { id: '3', city: 'Port Harcourt', country: 'Nigeria', isDefault: false },
];

export function LocationsScreen({ onBack }: LocationsScreenProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const [locations, setLocations] = useState(SAVED_LOCATIONS);
    const [searchQuery, setSearchQuery] = useState('');

    const handleSetDefault = (id: string) => {
        setLocations(locations.map(loc => ({
            ...loc,
            isDefault: loc.id === id,
        })));
    };

    const handleRemove = (id: string) => {
        setLocations(locations.filter(loc => loc.id !== id));
    };

    const renderLocation = ({ item }: { item: SavedLocation }) => (
        <View style={[styles.locationCard, { backgroundColor: Colors[colorScheme].card }]}>
            <View style={styles.locationInfo}>
                <View style={styles.locationHeader}>
                    <ThemedText style={styles.cityName}>{item.city}</ThemedText>
                    {item.isDefault && (
                        <View style={[styles.defaultBadge, { backgroundColor: Colors[colorScheme].accent }]}>
                            <ThemedText style={styles.defaultText}>Default</ThemedText>
                        </View>
                    )}
                </View>
                <ThemedText style={[styles.countryName, { color: Colors[colorScheme].secondaryText }]}>
                    {item.country}
                </ThemedText>
            </View>
            <View style={styles.locationActions}>
                {!item.isDefault && (
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => handleSetDefault(item.id)}
                    >
                        <Ionicons name="star-outline" size={20} color={Colors[colorScheme].accent} />
                    </TouchableOpacity>
                )}
                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleRemove(item.id)}
                >
                    <Ionicons name="trash-outline" size={20} color="#F44336" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors[colorScheme].text} />
                </TouchableOpacity>
                <ThemedText type="title" style={styles.title}>Locations</ThemedText>
                <View style={styles.placeholder} />
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <View style={[styles.searchBar, { backgroundColor: Colors[colorScheme].card }]}>
                    <Ionicons name="search" size={20} color={Colors[colorScheme].icon} />
                    <TextInput
                        style={[styles.searchInput, { color: Colors[colorScheme].text }]}
                        placeholder="Add new location..."
                        placeholderTextColor={Colors[colorScheme].secondaryText}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
            </View>

            {/* Locations List */}
            <FlatList
                data={locations}
                renderItem={renderLocation}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Ionicons name="location-outline" size={64} color={Colors[colorScheme].icon} />
                        <ThemedText style={[styles.emptyText, { color: Colors[colorScheme].secondaryText }]}>
                            No saved locations
                        </ThemedText>
                    </View>
                }
            />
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
    searchContainer: {
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        gap: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    locationCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
    },
    locationInfo: {
        flex: 1,
        gap: 6,
    },
    locationHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    cityName: {
        fontSize: 18,
        fontWeight: '600',
    },
    defaultBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    defaultText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    countryName: {
        fontSize: 14,
    },
    locationActions: {
        flexDirection: 'row',
        gap: 8,
    },
    actionButton: {
        padding: 8,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
        gap: 16,
    },
    emptyText: {
        fontSize: 16,
    },
});
