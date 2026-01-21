/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#2196F3'; // Vibrant blue
const tintColorDark = '#64B5F6'; // Lighter blue for dark mode

export const Colors = {
  light: {
    text: '#1A1A1A',
    background: '#FFFFFF',
    tint: tintColorLight,
    icon: '#5C6B7A',
    tabIconDefault: '#90A4AE',
    tabIconSelected: tintColorLight,
    card: '#F5F9FF', // Very light blue tint
    accent: '#2196F3', // Primary blue
    secondaryText: '#5C6B7A',
    surface: 'rgba(33, 150, 243, 0.05)', // Light blue overlay
  },
  dark: {
    text: '#FFFFFF',
    background: '#0D1B2A', // Deep blue-black
    tint: tintColorDark,
    icon: '#B0BEC5',
    tabIconDefault: '#78909C',
    tabIconSelected: tintColorDark,
    card: '#1B263B', // Dark blue card
    accent: '#64B5F6', // Light blue accent
    secondaryText: '#B0BEC5',
    surface: 'rgba(100, 181, 246, 0.08)', // Blue overlay for glassmorphism
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
