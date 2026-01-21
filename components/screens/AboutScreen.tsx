import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '../themed-text';

interface AboutScreenProps {
    onBack: () => void;
}

export function AboutScreen({ onBack }: AboutScreenProps) {
    const colorScheme = useColorScheme() ?? 'light';

    return (
        <View style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors[colorScheme].text} />
                </TouchableOpacity>
                <ThemedText type="title" style={styles.title}>About</ThemedText>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* App Icon */}
                <View style={styles.iconContainer}>
                    <View style={[styles.appIcon, { backgroundColor: Colors[colorScheme].accent }]}>
                        <Ionicons name="partly-sunny" size={48} color="#FFFFFF" />
                    </View>
                    <ThemedText style={styles.appName}>Weather App</ThemedText>
                    <ThemedText style={[styles.version, { color: Colors[colorScheme].secondaryText }]}>
                        Version 1.0.0
                    </ThemedText>
                </View>

                {/* Info Cards */}
                <View style={[styles.infoCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <Ionicons name="code-slash" size={24} color={Colors[colorScheme].accent} />
                    <View style={styles.infoContent}>
                        <ThemedText style={styles.infoLabel}>Developer</ThemedText>
                        <ThemedText style={[styles.infoValue, { color: Colors[colorScheme].secondaryText }]}>
                            Your Company Name
                        </ThemedText>
                    </View>
                </View>

                <View style={[styles.infoCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <Ionicons name="cloud" size={24} color={Colors[colorScheme].accent} />
                    <View style={styles.infoContent}>
                        <ThemedText style={styles.infoLabel}>Weather Data</ThemedText>
                        <ThemedText style={[styles.infoValue, { color: Colors[colorScheme].secondaryText }]}>
                            OpenWeatherMap API
                        </ThemedText>
                    </View>
                </View>

                <View style={[styles.infoCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <Ionicons name="calendar" size={24} color={Colors[colorScheme].accent} />
                    <View style={styles.infoContent}>
                        <ThemedText style={styles.infoLabel}>Release Date</ThemedText>
                        <ThemedText style={[styles.infoValue, { color: Colors[colorScheme].secondaryText }]}>
                            January 2026
                        </ThemedText>
                    </View>
                </View>

                {/* Links */}
                <ThemedText style={[styles.sectionTitle, { color: Colors[colorScheme].secondaryText }]}>
                    LEGAL
                </ThemedText>

                <TouchableOpacity style={[styles.linkCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <ThemedText style={styles.linkText}>Privacy Policy</ThemedText>
                    <Ionicons name="chevron-forward" size={20} color={Colors[colorScheme].icon} />
                </TouchableOpacity>

                <TouchableOpacity style={[styles.linkCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <ThemedText style={styles.linkText}>Terms of Service</ThemedText>
                    <Ionicons name="chevron-forward" size={20} color={Colors[colorScheme].icon} />
                </TouchableOpacity>

                <TouchableOpacity style={[styles.linkCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <ThemedText style={styles.linkText}>Licenses</ThemedText>
                    <Ionicons name="chevron-forward" size={20} color={Colors[colorScheme].icon} />
                </TouchableOpacity>

                {/* Copyright */}
                <ThemedText style={[styles.copyright, { color: Colors[colorScheme].secondaryText }]}>
                    © 2026 Weather App. All rights reserved.
                </ThemedText>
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
    iconContainer: {
        alignItems: 'center',
        paddingVertical: 32,
        gap: 12,
    },
    appIcon: {
        width: 96,
        height: 96,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    appName: {
        fontSize: 24,
        fontWeight: '700',
    },
    version: {
        fontSize: 14,
    },
    infoCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        gap: 16,
    },
    infoContent: {
        flex: 1,
        gap: 4,
    },
    infoLabel: {
        fontSize: 16,
        fontWeight: '600',
    },
    infoValue: {
        fontSize: 14,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '600',
        marginTop: 24,
        marginBottom: 12,
        letterSpacing: 0.5,
    },
    linkCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 12,
        marginBottom: 8,
    },
    linkText: {
        fontSize: 16,
        fontWeight: '500',
    },
    copyright: {
        textAlign: 'center',
        fontSize: 12,
        marginTop: 32,
        marginBottom: 24,
    },
});
