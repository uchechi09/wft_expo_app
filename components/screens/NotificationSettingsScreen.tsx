import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '../themed-text';

interface NotificationSettingsScreenProps {
    onBack: () => void;
}

export function NotificationSettingsScreen({ onBack }: NotificationSettingsScreenProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const [enabled, setEnabled] = useState(true);
    const [weatherAlerts, setWeatherAlerts] = useState(true);
    const [dailyForecast, setDailyForecast] = useState(true);
    const [severeWeather, setSevereWeather] = useState(true);
    const [rainAlerts, setRainAlerts] = useState(false);

    return (
        <View style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors[colorScheme].text} />
                </TouchableOpacity>
                <ThemedText type="title" style={styles.title}>Notifications</ThemedText>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Master Toggle */}
                <View style={[styles.masterCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={styles.settingRow}>
                        <View style={styles.settingInfo}>
                            <ThemedText style={styles.settingLabel}>Enable Notifications</ThemedText>
                            <ThemedText style={[styles.settingDescription, { color: Colors[colorScheme].secondaryText }]}>
                                Turn all notifications on/off
                            </ThemedText>
                        </View>
                        <Switch
                            value={enabled}
                            onValueChange={setEnabled}
                            trackColor={{ false: Colors[colorScheme].surface, true: Colors[colorScheme].accent }}
                            thumbColor="#FFFFFF"
                        />
                    </View>
                </View>

                {/* Notification Types */}
                <ThemedText style={[styles.sectionTitle, { color: Colors[colorScheme].secondaryText }]}>
                    NOTIFICATION TYPES
                </ThemedText>

                <View style={[styles.settingCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={styles.settingRow}>
                        <View style={styles.iconWrapper}>
                            <Ionicons name="warning" size={20} color={Colors[colorScheme].accent} />
                        </View>
                        <View style={styles.settingInfo}>
                            <ThemedText style={styles.settingLabel}>Weather Alerts</ThemedText>
                            <ThemedText style={[styles.settingDescription, { color: Colors[colorScheme].secondaryText }]}>
                                Important weather updates
                            </ThemedText>
                        </View>
                        <Switch
                            value={weatherAlerts}
                            onValueChange={setWeatherAlerts}
                            disabled={!enabled}
                            trackColor={{ false: Colors[colorScheme].surface, true: Colors[colorScheme].accent }}
                            thumbColor="#FFFFFF"
                        />
                    </View>
                </View>

                <View style={[styles.settingCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={styles.settingRow}>
                        <View style={styles.iconWrapper}>
                            <Ionicons name="sunny" size={20} color={Colors[colorScheme].accent} />
                        </View>
                        <View style={styles.settingInfo}>
                            <ThemedText style={styles.settingLabel}>Daily Forecast</ThemedText>
                            <ThemedText style={[styles.settingDescription, { color: Colors[colorScheme].secondaryText }]}>
                                Morning weather summary
                            </ThemedText>
                        </View>
                        <Switch
                            value={dailyForecast}
                            onValueChange={setDailyForecast}
                            disabled={!enabled}
                            trackColor={{ false: Colors[colorScheme].surface, true: Colors[colorScheme].accent }}
                            thumbColor="#FFFFFF"
                        />
                    </View>
                </View>

                <View style={[styles.settingCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={styles.settingRow}>
                        <View style={styles.iconWrapper}>
                            <Ionicons name="thunderstorm" size={20} color={Colors[colorScheme].accent} />
                        </View>
                        <View style={styles.settingInfo}>
                            <ThemedText style={styles.settingLabel}>Severe Weather</ThemedText>
                            <ThemedText style={[styles.settingDescription, { color: Colors[colorScheme].secondaryText }]}>
                                Storm and extreme warnings
                            </ThemedText>
                        </View>
                        <Switch
                            value={severeWeather}
                            onValueChange={setSevereWeather}
                            disabled={!enabled}
                            trackColor={{ false: Colors[colorScheme].surface, true: Colors[colorScheme].accent }}
                            thumbColor="#FFFFFF"
                        />
                    </View>
                </View>

                <View style={[styles.settingCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={styles.settingRow}>
                        <View style={styles.iconWrapper}>
                            <Ionicons name="rainy" size={20} color={Colors[colorScheme].accent} />
                        </View>
                        <View style={styles.settingInfo}>
                            <ThemedText style={styles.settingLabel}>Rain Alerts</ThemedText>
                            <ThemedText style={[styles.settingDescription, { color: Colors[colorScheme].secondaryText }]}>
                                Notify when rain is expected
                            </ThemedText>
                        </View>
                        <Switch
                            value={rainAlerts}
                            onValueChange={setRainAlerts}
                            disabled={!enabled}
                            trackColor={{ false: Colors[colorScheme].surface, true: Colors[colorScheme].accent }}
                            thumbColor="#FFFFFF"
                        />
                    </View>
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
    masterCard: {
        borderRadius: 12,
        marginBottom: 8,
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
        padding: 16,
        gap: 12,
    },
    iconWrapper: {
        width: 32,
        alignItems: 'center',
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
