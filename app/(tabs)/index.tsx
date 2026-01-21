import { HourlyForecast } from '@/components/HourlyForecast';
import { MainHeroCard } from '@/components/MainHeroCard';
import { WeatherHeader } from '@/components/WeatherHeader';
import { WeatherStatsBar } from '@/components/WeatherStatsBar';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? 'light';

  return (
    <View style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <WeatherHeader location="Lagos, Nigeria" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <MainHeroCard temperature={29} condition="Expect high rain today." />
        <WeatherStatsBar />
        <HourlyForecast />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40, // Status bar padding
  },
  scrollContent: {
    paddingBottom: 100, // Extra padding for bottom navigation
  },
});
