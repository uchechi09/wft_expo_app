import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '../themed-text';

interface SettingsScreenProps {
    onBack: () => void;
}

export function SettingsScreen({ onBack }: SettingsScreenProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const [autoRefresh, setAutoRefresh] = useState(true);
    const [notifications, setNotifications] = useState(true);
    const [locationServices, setLocationServices] = useState(true);

    return (
        <View style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors[colorScheme].text} />
                </TouchableOpacity>
                <ThemedText type="title" style={styles.title}>Settings</ThemedText>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* General Section */}
                <ThemedText style={[styles.sectionTitle, { color: Colors[colorScheme].secondaryText }]}>
                    GENERAL
                </ThemedText>

                <View style={[styles.settingCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={styles.settingRow}>
                        <View style={styles.settingInfo}>
                            <ThemedText style={styles.settingLabel}>Auto Refresh</ThemedText>
                            <ThemedText style={[styles.settingDescription, { color: Colors[colorScheme].secondaryText }]}>
                                Update weather automatically
                            </ThemedText>
                        </View>
                        <Switch
                            value={autoRefresh}
                            onValueChange={setAutoRefresh}
                            trackColor={{ false: Colors[colorScheme].surface, true: Colors[colorScheme].accent }}
                            thumbColor="#FFFFFF"
                        />
                    </View>
                </View>

                <View style={[styles.settingCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={styles.settingRow}>
                        <View style={styles.settingInfo}>
                            <ThemedText style={styles.settingLabel}>Location Services</ThemedText>
                            <ThemedText style={[styles.settingDescription, { color: Colors[colorScheme].secondaryText }]}>
                                Use current location
                            </ThemedText>
                        </View>
                        <Switch
                            value={locationServices}
                            onValueChange={setLocationServices}
                            trackColor={{ false: Colors[colorScheme].surface, true: Colors[colorScheme].accent }}
                            thumbColor="#FFFFFF"
                        />
                    </View>
                </View>

                {/* Notifications Section */}
                <ThemedText style={[styles.sectionTitle, { color: Colors[colorScheme].secondaryText }]}>
                    NOTIFICATIONS
                </ThemedText>

                <View style={[styles.settingCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={styles.settingRow}>
                        <View style={styles.settingInfo}>
                            <ThemedText style={styles.settingLabel}>Push Notifications</ThemedText>
                            <ThemedText style={[styles.settingDescription, { color: Colors[colorScheme].secondaryText }]}>
                                Receive weather alerts
                            </ThemedText>
                        </View>
                        <Switch
                            value={notifications}
                            onValueChange={setNotifications}
                            trackColor={{ false: Colors[colorScheme].surface, true: Colors[colorScheme].accent }}
                            thumbColor="#FFFFFF"
                        />
                    </View>
                </View>

                {/* Appearance Section */}
                <ThemedText style={[styles.sectionTitle, { color: Colors[colorScheme].secondaryText }]}>
                    APPEARANCE
                </ThemedText>

                <TouchableOpacity style={[styles.settingCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={styles.settingRow}>
                        <View style={styles.settingInfo}>
                            <ThemedText style={styles.settingLabel}>Theme</ThemedText>
                            <ThemedText style={[styles.settingDescription, { color: Colors[colorScheme].secondaryText }]}>
                                {colorScheme === 'dark' ? 'Dark' : 'Light'}
                            </ThemedText>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={Colors[colorScheme].icon} />
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.settingCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={styles.settingRow}>
                        <View style={styles.settingInfo}>
                            <ThemedText style={styles.settingLabel}>Language</ThemedText>
                            <ThemedText style={[styles.settingDescription, { color: Colors[colorScheme].secondaryText }]}>
                                English
                            </ThemedText>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={Colors[colorScheme].icon} />
                    </View>
                </TouchableOpacity>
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
    settingCard: {
        borderRadius: 12,
        marginBottom: 8,
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
    },
    settingInfo: {
        flex: 1,
        gap: 4,
    },
    settingLabel: {
        fontSize: 16,
        fontWeight: '500',
    },
    settingDescription: {
        fontSize: 13,
    },
});
