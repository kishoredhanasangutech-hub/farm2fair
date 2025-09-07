import { Product } from '../types';

export interface ForecastDataPoint {
  name: string;
  sales: number;
  forecast: number;
}

// A simple map to simulate seasonality for different millet types
const milletSeasonality: { [key: string]: number } = {
  'Foxtail': 1.1,
  'Pearl': 1.2,
  'Little': 0.9,
  'Sorghum': 1.0,
  'Finger': 1.3,
  'Barnyard': 0.8,
  'default': 1.0,
};

/**
 * Generates simulated sales and forecast data for the last 6 months.
 * @param products - The list of products to base the forecast on.
 * @returns An array of data points for the chart.
 */
export function generateForecastData(products: Product[]): ForecastDataPoint[] {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  
  // Calculate a base sales figure from product stock and price
  const baseSales = products.reduce((acc, p) => acc + p.price * p.stock, 0) / 100; // a scaling factor
  if (baseSales === 0) {
      return months.map(m => ({name: m, sales: 0, forecast: 0}));
  }

  // Calculate an average seasonality for the farmer's products
  const avgSeasonality = products.reduce((acc, p) => acc + (milletSeasonality[p.milletType] || milletSeasonality.default), 0) / products.length;

  return months.map((month, i) => {
    // Simulate some trend and random fluctuation
    const trend = 1 + i * 0.05;
    const fluctuation = 0.9 + Math.random() * 0.2; // between 0.9 and 1.1
    const simulatedSales = Math.round((baseSales * trend * fluctuation * avgSeasonality) / 10) * 10;

    // AI forecast is close but not perfect
    const forecastFluctuation = 0.95 + Math.random() * 0.1; // between 0.95 and 1.05
    const simulatedForecast = Math.round((simulatedSales * forecastFluctuation) / 10) * 10;

    return {
      name: month,
      sales: simulatedSales,
      forecast: simulatedForecast,
    };
  });
}

/**
 * Generates a simple, textual AI demand prediction for a single product.
 * @param product - The product to generate a forecast for.
 * @returns A string with the demand prediction.
 */
export function generateProductForecast(product: Product): string {
    const seasonality = milletSeasonality[product.milletType] || milletSeasonality.default;
    let prediction = '';

    if (seasonality > 1.1) {
        prediction = 'High demand expected next month due to seasonal preference.';
    } else if (product.rating > 4.7) {
        prediction = 'Strong, consistent demand predicted due to high ratings.';
    } else if (product.price < 90) {
        prediction = 'Increased demand likely due to competitive pricing.';
    } else {
        prediction = 'Stable demand forecast for the upcoming period.';
    }
    
    // Add some price suggestion logic
    const suggestedPrice = Math.round(product.price * (0.95 + (seasonality - 1) + (product.rating - 4.5) * 0.2));
    
    return `${prediction} Suggested price: ₹${suggestedPrice}/kg.`;
}
