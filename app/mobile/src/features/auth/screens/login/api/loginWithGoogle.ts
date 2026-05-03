import Constants from 'expo-constants';
import { Platform } from 'react-native';

const API_PORT = 3333;

function getExpoHostApiUrl() {
  const hostUri = Constants.expoConfig?.hostUri;

  if (!hostUri) {
    return null;
  }

  const [host] = hostUri.split(':');

  if (!host) {
    return null;
  }

  return `http://${host}:${API_PORT}/api`;
}

function getDefaultApiUrl() {
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:3333/api';
  }

  const expoHostApiUrl = getExpoHostApiUrl();

  if (expoHostApiUrl) {
    return expoHostApiUrl;
  }

  return 'http://localhost:3333/api';
}

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? getDefaultApiUrl();

interface LoginWithGoogleParams {
  idToken: string;
}

export async function loginWithGoogle({ idToken }: LoginWithGoogleParams) {
  const response = await fetch(`${API_URL}/auth/google`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      idToken,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Falha ao autenticar com Google.');
  }

  const responseData = await response.json();

  if (responseData.token) {
    const { setToken } = await import('./authStorage');
    await setToken(responseData.token);
  }

  return responseData as { message: string; user: { id: number; name: string; email: string }; token?: string };
}
