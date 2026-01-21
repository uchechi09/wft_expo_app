import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

interface Notification {
    id: string;
    type: 'warning' | 'info' | 'alert';
    title: string;
    message: string;
    time: string;
    icon: string;
}

const NOTIFICATIONS: Notification[] = [
    {
        id: '1',
        type: 'warning',
        title: 'Heavy Rain Alert',
        message: 'Heavy rainfall expected in Lagos today. Carry an umbrella!',
        time: '2 hours ago',
        icon: 'warning',
    },
    {
        id: '2',
        type: 'info',
        title: 'Temperature Drop',
        message: 'Temperature will drop by 5°C tonight. Plan accordingly.',
        time: '5 hours ago',
        icon: 'thermometer',
    },
    {
        id: '3',
        type: 'alert',
        title: 'Storm Warning',
        message: 'Severe thunderstorm warning issued for your area.',
        time: '1 day ago',
        icon: 'thunderstorm',
    },
    {
        id: '4',
        type: 'info',
        title: 'UV Index High',
        message: 'UV index will be high tomorrow. Use sunscreen.',
        time: '1 day ago',
        icon: 'sunny',
    },
    {
        id: '5',
        type: 'info',
        title: 'Air Quality Good',
        message: 'Air quality is good today. Great day for outdoor activities!',
        time: '2 days ago',
        icon: 'leaf',
    },
];

export default function NotificationsScreen() {
    const colorScheme = useColorScheme() ?? 'light';

    const getNotificationColor = (type: string) => {
        switch (type) {
            case 'warning':
                return '#FF9800';
            case 'alert':
                return '#F44336';
            case 'info':
            default:
                return Colors[colorScheme].accent;
        }
    };

    const renderNotification = ({ item }: { item: Notification }) => (
        <View style={[styles.notificationCard, { backgroundColor: Colors[colorScheme].card }]}>
            <View style={[styles.iconContainer, { backgroundColor: getNotificationColor(item.type) + '20' }]}>
                <Ionicons name={item.icon as any} size={24} color={getNotificationColor(item.type)} />
            </View>
            <View style={styles.notificationContent}>
                <View style={styles.notificationHeader}>
                    <ThemedText style={styles.notificationTitle}>{item.title}</ThemedText>
                    <ThemedText style={[styles.notificationTime, { color: Colors[colorScheme].secondaryText }]}>
                        {item.time}
                    </ThemedText>
                </View>
                <ThemedText style={[styles.notificationMessage, { color: Colors[colorScheme].secondaryText }]}>
                    {item.message}
                </ThemedText>
            </View>
        </View>
    );

    return (
        <View style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
            <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />

            {/* Header */}
            <View style={styles.header}>
                <ThemedText type="title" style={styles.title}>Notifications</ThemedText>
                <ThemedText style={[styles.subtitle, { color: Colors[colorScheme].secondaryText }]}>
                    Weather alerts and updates
                </ThemedText>
            </View>

            {/* Notifications List */}
            <FlatList
                data={NOTIFICATIONS}
                renderItem={renderNotification}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.notificationsList}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Ionicons name="notifications-off-outline" size={64} color={Colors[colorScheme].icon} />
                        <ThemedText style={[styles.emptyText, { color: Colors[colorScheme].secondaryText }]}>
                            No notifications yet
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
        paddingTop: 40,
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20,
    },
    title: {
        fontSize: 28,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
    },
    notificationsList: {
        padding: 20,
        paddingBottom: 100,
    },
    notificationCard: {
        flexDirection: 'row',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        gap: 12,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    notificationContent: {
        flex: 1,
        gap: 6,
    },
    notificationHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    notificationTitle: {
        fontSize: 16,
        fontWeight: '600',
        flex: 1,
    },
    notificationTime: {
        fontSize: 12,
    },
    notificationMessage: {
        fontSize: 14,
        lineHeight: 20,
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
