import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '../themed-text';

interface HelpScreenProps {
    onBack: () => void;
}

interface FAQItem {
    question: string;
    answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
    {
        question: 'How do I add a new location?',
        answer: 'Go to Menu > Manage Locations and use the search bar to add new cities.',
    },
    {
        question: 'How do I change temperature units?',
        answer: 'Navigate to Menu > Units and select your preferred temperature unit (Celsius or Fahrenheit).',
    },
    {
        question: 'Why are notifications not working?',
        answer: 'Check Menu > Notifications to ensure notifications are enabled. Also verify your device notification settings.',
    },
    {
        question: 'How often does weather data update?',
        answer: 'Weather data updates automatically every 30 minutes when auto-refresh is enabled in Settings.',
    },
];

export function HelpScreen({ onBack }: HelpScreenProps) {
    const colorScheme = useColorScheme() ?? 'light';

    return (
        <View style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors[colorScheme].text} />
                </TouchableOpacity>
                <ThemedText type="title" style={styles.title}>Help & Support</ThemedText>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Quick Actions */}
                <ThemedText style={[styles.sectionTitle, { color: Colors[colorScheme].secondaryText }]}>
                    QUICK ACTIONS
                </ThemedText>

                <TouchableOpacity style={[styles.actionCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={[styles.actionIcon, { backgroundColor: Colors[colorScheme].accent + '20' }]}>
                        <Ionicons name="mail" size={24} color={Colors[colorScheme].accent} />
                    </View>
                    <View style={styles.actionContent}>
                        <ThemedText style={styles.actionTitle}>Contact Support</ThemedText>
                        <ThemedText style={[styles.actionDescription, { color: Colors[colorScheme].secondaryText }]}>
                            Get help from our team
                        </ThemedText>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={Colors[colorScheme].icon} />
                </TouchableOpacity>

                <TouchableOpacity style={[styles.actionCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={[styles.actionIcon, { backgroundColor: '#F44336' + '20' }]}>
                        <Ionicons name="bug" size={24} color="#F44336" />
                    </View>
                    <View style={styles.actionContent}>
                        <ThemedText style={styles.actionTitle}>Report a Bug</ThemedText>
                        <ThemedText style={[styles.actionDescription, { color: Colors[colorScheme].secondaryText }]}>
                            Help us improve the app
                        </ThemedText>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={Colors[colorScheme].icon} />
                </TouchableOpacity>

                <TouchableOpacity style={[styles.actionCard, { backgroundColor: Colors[colorScheme].card }]}>
                    <View style={[styles.actionIcon, { backgroundColor: '#4CAF50' + '20' }]}>
                        <Ionicons name="bulb" size={24} color="#4CAF50" />
                    </View>
                    <View style={styles.actionContent}>
                        <ThemedText style={styles.actionTitle}>Feature Request</ThemedText>
                        <ThemedText style={[styles.actionDescription, { color: Colors[colorScheme].secondaryText }]}>
                            Suggest new features
                        </ThemedText>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={Colors[colorScheme].icon} />
                </TouchableOpacity>

                {/* FAQ */}
                <ThemedText style={[styles.sectionTitle, { color: Colors[colorScheme].secondaryText }]}>
                    FREQUENTLY ASKED QUESTIONS
                </ThemedText>

                {FAQ_ITEMS.map((item, index) => (
                    <View key={index} style={[styles.faqCard, { backgroundColor: Colors[colorScheme].card }]}>
                        <ThemedText style={styles.question}>{item.question}</ThemedText>
                        <ThemedText style={[styles.answer, { color: Colors[colorScheme].secondaryText }]}>
                            {item.answer}
                        </ThemedText>
                    </View>
                ))}

                {/* Tutorial */}
                <ThemedText style={[styles.sectionTitle, { color: Colors[colorScheme].secondaryText }]}>
                    TUTORIAL
                </ThemedText>

                <TouchableOpacity style={[styles.tutorialCard, { backgroundColor: Colors[colorScheme].accent }]}>
                    <Ionicons name="play-circle" size={32} color="#FFFFFF" />
                    <View style={styles.tutorialContent}>
                        <ThemedText style={styles.tutorialTitle}>Getting Started Guide</ThemedText>
                        <ThemedText style={styles.tutorialDescription}>
                            Learn how to use all features
                        </ThemedText>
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
    actionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        gap: 12,
    },
    actionIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionContent: {
        flex: 1,
        gap: 4,
    },
    actionTitle: {
        fontSize: 16,
        fontWeight: '600',
    },
    actionDescription: {
        fontSize: 13,
    },
    faqCard: {
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        gap: 8,
    },
    question: {
        fontSize: 16,
        fontWeight: '600',
    },
    answer: {
        fontSize: 14,
        lineHeight: 20,
    },
    tutorialCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        borderRadius: 12,
        gap: 16,
        marginBottom: 24,
    },
    tutorialContent: {
        flex: 1,
        gap: 4,
    },
    tutorialTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    tutorialDescription: {
        fontSize: 14,
        color: '#FFFFFF',
        opacity: 0.9,
    },
});
