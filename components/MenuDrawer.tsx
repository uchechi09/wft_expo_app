import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { AboutScreen } from './screens/AboutScreen';
import { HelpScreen } from './screens/HelpScreen';
import { LocationsScreen } from './screens/LocationsScreen';
import { NotificationSettingsScreen } from './screens/NotificationSettingsScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { UnitsScreen } from './screens/UnitsScreen';
import { ThemedText } from './themed-text';

interface MenuDrawerProps {
    visible: boolean;
    onClose: () => void;
}

interface MenuItem {
    id: string;
    title: string;
    icon: string;
    subtitle?: string;
}

const MENU_ITEMS: MenuItem[] = [
    { id: 'settings', title: 'Settings', icon: 'settings-outline', subtitle: 'App preferences' },
    { id: 'locations', title: 'Manage Locations', icon: 'location-outline', subtitle: 'Saved locations' },
    { id: 'units', title: 'Units', icon: 'speedometer-outline', subtitle: 'Temperature & wind' },
    { id: 'notifications', title: 'Notifications', icon: 'notifications-outline', subtitle: 'Weather alerts' },
    { id: 'about', title: 'About', icon: 'information-circle-outline', subtitle: 'App information' },
    { id: 'help', title: 'Help & Support', icon: 'help-circle-outline', subtitle: 'Get assistance' },
];

type ScreenType = 'menu' | 'settings' | 'locations' | 'units' | 'notifications' | 'about' | 'help';

export function MenuDrawer({ visible, onClose }: MenuDrawerProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const [activeScreen, setActiveScreen] = useState<ScreenType>('menu');

    const handleMenuItemPress = (itemId: string) => {
        setActiveScreen(itemId as ScreenType);
    };

    const handleBackToMenu = () => {
        setActiveScreen('menu');
    };

    const handleClose = () => {
        setActiveScreen('menu');
        onClose();
    };

    const renderScreen = () => {
        switch (activeScreen) {
            case 'settings':
                return <SettingsScreen onBack={handleBackToMenu} />;
            case 'locations':
                return <LocationsScreen onBack={handleBackToMenu} />;
            case 'units':
                return <UnitsScreen onBack={handleBackToMenu} />;
            case 'notifications':
                return <NotificationSettingsScreen onBack={handleBackToMenu} />;
            case 'about':
                return <AboutScreen onBack={handleBackToMenu} />;
            case 'help':
                return <HelpScreen onBack={handleBackToMenu} />;
            default:
                return (
                    <View style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
                        {/* Header */}
                        <View style={styles.drawerHeader}>
                            <View>
                                <ThemedText type="title" style={styles.drawerTitle}>Menu</ThemedText>
                                <ThemedText style={[styles.drawerSubtitle, { color: Colors[colorScheme].secondaryText }]}>
                                    Weather App Settings
                                </ThemedText>
                            </View>
                            <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                                <Ionicons name="close" size={28} color={Colors[colorScheme].text} />
                            </TouchableOpacity>
                        </View>

                        {/* Menu Items */}
                        <ScrollView style={styles.menuContent} showsVerticalScrollIndicator={false}>
                            {MENU_ITEMS.map((item) => (
                                <TouchableOpacity
                                    key={item.id}
                                    style={[styles.menuItem, { backgroundColor: Colors[colorScheme].card }]}
                                    onPress={() => handleMenuItemPress(item.id)}
                                >
                                    <View style={[styles.iconContainer, { backgroundColor: Colors[colorScheme].accent + '20' }]}>
                                        <Ionicons name={item.icon as any} size={24} color={Colors[colorScheme].accent} />
                                    </View>
                                    <View style={styles.menuItemContent}>
                                        <ThemedText style={styles.menuItemTitle}>{item.title}</ThemedText>
                                        {item.subtitle && (
                                            <ThemedText style={[styles.menuItemSubtitle, { color: Colors[colorScheme].secondaryText }]}>
                                                {item.subtitle}
                                            </ThemedText>
                                        )}
                                    </View>
                                    <Ionicons name="chevron-forward" size={20} color={Colors[colorScheme].icon} />
                                </TouchableOpacity>
                            ))}

                            {/* App Version */}
                            <View style={styles.versionContainer}>
                                <ThemedText style={[styles.versionText, { color: Colors[colorScheme].secondaryText }]}>
                                    Weather App v1.0.0
                                </ThemedText>
                            </View>
                        </ScrollView>
                    </View>
                );
        }
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={handleClose}
        >
            <View style={styles.modalOverlay}>
                {/* Backdrop */}
                <TouchableOpacity
                    style={styles.backdrop}
                    activeOpacity={1}
                    onPress={handleClose}
                />

                {/* Drawer */}
                <View style={styles.drawer}>
                    {renderScreen()}
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        flexDirection: 'row',
    },
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    drawer: {
        width: '80%',
        maxWidth: 320,
        shadowColor: '#000',
        shadowOffset: { width: 2, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 5,
    },
    container: {
        flex: 1,
    },
    drawerHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: 20,
        paddingTop: 50,
        paddingBottom: 24,
    },
    drawerTitle: {
        fontSize: 28,
        marginBottom: 4,
    },
    drawerSubtitle: {
        fontSize: 14,
    },
    closeButton: {
        padding: 4,
    },
    menuContent: {
        flex: 1,
        paddingHorizontal: 16,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        marginBottom: 8,
        gap: 12,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuItemContent: {
        flex: 1,
        gap: 2,
    },
    menuItemTitle: {
        fontSize: 16,
        fontWeight: '600',
    },
    menuItemSubtitle: {
        fontSize: 13,
    },
    versionContainer: {
        alignItems: 'center',
        paddingVertical: 24,
    },
    versionText: {
        fontSize: 12,
    },
});
