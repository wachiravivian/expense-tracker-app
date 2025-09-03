import { Dimensions, PixelRatio } from "react-native";
import { theme } from '../constants/theme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

const [shortDimension, longDimension] =
SCREEN_WIDTH < SCREEN_HEIGHT
? [SCREEN_WIDTH, SCREEN_HEIGHT]
: [SCREEN_HEIGHT, SCREEN_WIDTH];

const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

export const scale = (size: number) =>
    Math.round(
        PixelRatio.roundToNearestPixel(
            (shortDimension / guidelineBaseWidth) * (size as number)
        )
    );
    export const verticalScale = (size: number) =>
        Math.round(
            PixelRatio.roundToNearestPixel(
                (longDimension / guidelineBaseHeight) * (size as number)
            )
        );

export const createStyles = (styles: any) => styles;

export const getCategoryColor = (category: string) => {
  const colors = {
    food: theme.colors.secondary,
    transportation: theme.colors.info,
    entertainment: theme.colors.primary,
    shopping: theme.colors.warning,
    health: theme.colors.success,
    education: theme.colors.danger,
    bills: theme.colors.gray[600],
    other: theme.colors.gray[500],
  };
  
  return colors[category as keyof typeof colors] || colors.other;
};

export const getCategoryIcon = (category: string) => {
  const icons = {
    food: '🍕',
    transportation: '🚗',
    entertainment: '🎬',
    shopping: '🛍️',
    health: '💊',
    education: '📚',
    bills: '📄',
    other: '💰',
  };
  
  return icons[category as keyof typeof icons] || icons.other;
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};