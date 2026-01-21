import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { CalendarModal } from './CalendarModal';
import { MenuDrawer } from './MenuDrawer';
import { ThemedText } from './themed-text';

interface WeatherHeaderProps {
    location: string;
}

export function WeatherHeader({ location }: WeatherHeaderProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const [menuVisible, setMenuVisible] = useState(false);
    const [calendarVisible, setCalendarVisible] = useState(false);

    const handleMenuOpen = () => {
        setMenuVisible(true);
    };

    const handleMenuClose = () => {
        setMenuVisible(false);
    };

    const handleCalendarOpen = () => {
        setCalendarVisible(true);
    };

    const handleCalendarClose = () => {
        setCalendarVisible(false);
    };

    return (
        <>
            <View style={styles.header}>
                <TouchableOpacity style={styles.iconButton} onPress={handleMenuOpen}>
                    <Ionicons name="menu-outline" size={24} color={Colors[colorScheme].text} />
                </TouchableOpacity>

                <View style={styles.locationContainer}>
                    <ThemedText type="defaultSemiBold" style={styles.locationText}>
                        {location}
                    </ThemedText>
                </View>

                <TouchableOpacity style={styles.iconButton} onPress={handleCalendarOpen}>
                    <Ionicons name="calendar-clear-outline" size={24} color={Colors[colorScheme].text} />
                </TouchableOpacity>
            </View>

            {/* Menu Drawer */}
            <MenuDrawer visible={menuVisible} onClose={handleMenuClose} />

            {/* Calendar Modal */}
            <CalendarModal visible={calendarVisible} onClose={handleCalendarClose} />
        </>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 10,
        height: 60,
    },
    iconButton: {
        padding: 8,
    },
    locationContainer: {
        flex: 1,
        alignItems: 'center',
    },
    locationText: {
        fontSize: 18,
    },
});
