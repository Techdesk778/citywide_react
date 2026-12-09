import type { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: config.name ?? 'citywide',
  slug: config.slug ?? 'citywide',
  plugins: [...(config.plugins ?? []), 'expo-secure-store'],
  extra: {
    ...config.extra,
    api: {
      baseUrl:
        process.env.EXPO_PUBLIC_API_BASE_URL ??
        // API INTEGRATION: set EXPO_PUBLIC_API_BASE_URL after the backend domain is approved.
        // Example:
        // EXPO_PUBLIC_API_BASE_URL=https://api.citywide.example/v1
        '',
    },
  },
});
