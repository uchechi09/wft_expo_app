import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { FlatList, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

interface SearchResult {
    id: string;
    city: string;
    country: string;
    temperature: number;
    condition: string;
    icon: string;
}

const RECENT_SEARCHES = [
    'Lagos, Nigeria',
    'Abuja, Nigeria',
    'Port Harcourt, Nigeria',
    'Kano, Nigeria',
];

const MOCK_RESULTS: SearchResult[] = [
    { id: '1', city: 'Lagos', country: 'Nigeria', temperature: 28, condition: 'Partly Cloudy', icon: 'partly-sunny' },
    { id: '2', city: 'Abuja', country: 'Nigeria', temperature: 30, condition: 'Sunny', icon: 'sunny' },
    { id: '3', city: 'Port Harcourt', country: 'Nigeria', temperature: 27, condition: 'Rainy', icon: 'rainy' },
    { id: '4', city: 'Kano', country: 'Nigeria', temperature: 32, condition: 'Sunny', icon: 'sunny' },
    { id: '5', city: 'Ibadan', country: 'Nigeria', temperature: 29, condition: 'Cloudy', icon: 'cloudy' },
    { id: '6', city: 'Enugu', country: 'Nigeria', temperature: 26, condition: 'Partly Cloudy', icon: 'partly-sunny' },
];

export default function SearchScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
    const [showResults, setShowResults] = useState(false);

    const handleSearch = (text: string) => {
        setSearchQuery(text);
        if (text.length > 0) {
            // Filter mock results based on search query
            const filtered = MOCK_RESULTS.filter(result =>
                result.city.toLowerCase().includes(text.toLowerCase()) ||
                result.country.toLowerCase().includes(text.toLowerCase())
            );
            setSearchResults(filtered);
            setShowResults(true);
        } else {
            setShowResults(false);
        }
    };

    const handleRecentSearch = (location: string) => {
        setSearchQuery(location);
        handleSearch(location);
    };

    const renderSearchResult = ({ item }: { item: SearchResult }) => (
        <TouchableOpacity
            style={[styles.resultCard, { backgroundColor: Colors[colorScheme].card }]}
        >
            <View style={styles.resultLeft}>
                <Ionicons name={item.icon as any} size={32} color={Colors[colorScheme].accent} />
                <View style={styles.resultInfo}>
                    <ThemedText style={styles.cityName}>{item.city}</ThemedText>
                    <ThemedText style={[styles.country, { color: Colors[colorScheme].secondaryText }]}>
                        {item.country}
                    </ThemedText>
                </View>
            </View>
            <View style={styles.resultRight}>
                <ThemedText style={styles.temperature}>{item.temperature}°</ThemedText>
                <ThemedText style={[styles.condition, { color: Colors[colorScheme].secondaryText }]}>
                    {item.condition}
                </ThemedText>
            </View>
        </TouchableOpacity>
    );

    const renderRecentSearch = (location: string, index: number) => (
        <TouchableOpacity
            key={index}
            style={[styles.recentItem, { backgroundColor: Colors[colorScheme].card }]}
            onPress={() => handleRecentSearch(location)}
        >
            <Ionicons name="time-outline" size={20} color={Colors[colorScheme].icon} />
            <ThemedText style={styles.recentText}>{location}</ThemedText>
            <Ionicons name="arrow-forward" size={20} color={Colors[colorScheme].icon} />
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
            <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />

            {/* Header */}
            <View style={styles.header}>
                <ThemedText type="title" style={styles.title}>Search Location</ThemedText>
            </View>

            {/* Search Bar */}
            <View style={[styles.searchBar, { backgroundColor: Colors[colorScheme].card }]}>
                <Ionicons name="search" size={20} color={Colors[colorScheme].icon} />
                <TextInput
                    style={[styles.searchInput, { color: Colors[colorScheme].text }]}
                    placeholder="Search for a city..."
                    placeholderTextColor={Colors[colorScheme].secondaryText}
                    value={searchQuery}
                    onChangeText={handleSearch}
                />
                {searchQuery.length > 0 && (
                    <TouchableOpacity onPress={() => handleSearch('')}>
                        <Ionicons name="close-circle" size={20} color={Colors[colorScheme].icon} />
                    </TouchableOpacity>
                )}
            </View>

            {/* Content */}
            {showResults ? (
                <FlatList
                    data={searchResults}
                    renderItem={renderSearchResult}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.resultsList}
                    ListEmptyComponent={
                        <View style={styles.emptyState}>
                            <Ionicons name="search-outline" size={64} color={Colors[colorScheme].icon} />
                            <ThemedText style={[styles.emptyText, { color: Colors[colorScheme].secondaryText }]}>
                                No results found
                            </ThemedText>
                        </View>
                    }
                />
            ) : (
                <View style={styles.recentSection}>
                    <ThemedText style={[styles.sectionTitle, { color: Colors[colorScheme].secondaryText }]}>
                        Recent Searches
                    </ThemedText>
                    {RECENT_SEARCHES.map(renderRecentSearch)}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 40,
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20,
    },
    title: {
        fontSize: 28,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 20,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        gap: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
    },
    recentSection: {
        marginTop: 24,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 12,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    recentItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        marginBottom: 8,
        gap: 12,
    },
    recentText: {
        flex: 1,
        fontSize: 16,
    },
    resultsList: {
        padding: 20,
        paddingBottom: 100,
    },
    resultCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
    },
    resultLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    resultInfo: {
        gap: 4,
    },
    cityName: {
        fontSize: 18,
        fontWeight: '600',
    },
    country: {
        fontSize: 14,
    },
    resultRight: {
        alignItems: 'flex-end',
        gap: 4,
    },
    temperature: {
        fontSize: 24,
        fontWeight: '600',
    },
    condition: {
        fontSize: 12,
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
