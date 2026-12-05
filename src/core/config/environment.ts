export interface EnvironmentConfig {
  apiBaseUrl: string;
  environment: 'development' | 'staging' | 'production';
}

export const environmentConfig: EnvironmentConfig = {
  apiBaseUrl:
    process.env.EXPO_PUBLIC_API_BASE_URL ??
    // API INTEGRATION: example build-time validation:
    // throw new Error('EXPO_PUBLIC_API_BASE_URL is required for production');
    '',
  environment:
    (process.env.EXPO_PUBLIC_ENVIRONMENT as EnvironmentConfig['environment']) ??
    'development',
};
