import Constants from 'expo-constants';
import { Platform } from 'react-native';

const DEFAULT_BASE_URL = 'http://127.0.0.1:8000';

function sanitizeBaseUrl(input?: string): string | null {
  if (!input) return null;
  let value = String(input).trim();
  if (!value) return null;
  if (!/^https?:\/\//i.test(value)) {
    value = `http://${value}`;
  }
  return value.endsWith('/') ? value.slice(0, -1) : value;
}

function inferExpoHostBase(): string | null {
  const hostCandidate =
    Constants.expoConfig?.hostUri ||
    Constants.expoGoConfig?.debuggerHost ||
    Constants.manifest?.debuggerHost ||
    '';

  if (!hostCandidate) return null;
  const host = hostCandidate.split(':')[0];
  if (!host) return null;

  if (host === 'localhost' || host === '127.0.0.1') {
    if (Platform.OS === 'android') {
      return 'http://10.0.2.2:8000';
    }
    return DEFAULT_BASE_URL;
  }

  return `http://${host}:8000`;
}

let cachedBaseUrl: string | null = null;

export function getApiBaseUrl(): string {
  if (cachedBaseUrl) return cachedBaseUrl;

  const envUrl = process.env.EXPO_PUBLIC_API_URL;
  const fromEnv = sanitizeBaseUrl(envUrl);
  if (fromEnv) {
    cachedBaseUrl = fromEnv;
    return cachedBaseUrl;
  }

  const inferred = inferExpoHostBase();
  if (inferred) {
    cachedBaseUrl = inferred;
    return cachedBaseUrl;
  }

  cachedBaseUrl = DEFAULT_BASE_URL;
  return cachedBaseUrl;
}
