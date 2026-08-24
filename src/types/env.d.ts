declare module 'react-native-config' {
  interface NativeConfig {
    // API Configuration
    API_BASE_URL?: string;
    API_TIMEOUT?: string;
    API_VERSION?: string;
    
    // App Configuration
    APP_NAME?: string;
    APP_VERSION?: string;
    BUILD_NUMBER?: string;
    
    // Environment
    NODE_ENV?: 'development' | 'staging' | 'production';
    IS_DEVELOPMENT?: string;
    IS_PRODUCTION?: string;
    
    // Feature Flags
    ENABLE_ANALYTICS?: string;
    ENABLE_CRASH_REPORTING?: string;
    ENABLE_DEBUG_LOGGING?: string;
    
    // Third-party Services
    SENTRY_DSN?: string;
    GOOGLE_ANALYTICS_ID?: string;
    
    // Development Settings
    DEBUG_MODE?: string;
    LOG_LEVEL?: string;
  }
  
  const Config: NativeConfig;
  export default Config;
} 