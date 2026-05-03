import Constants from 'expo-constants';
import { Platform } from 'react-native';

const LOCALHOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';

function getApiUrl() {
  const debuggerHost = Constants.expoConfig?.hostUri;
  const devHost = debuggerHost ? debuggerHost.split(':')[0] : LOCALHOST;
  const baseUrl = process.env.EXPO_PUBLIC_API_URL ?? `http://${devHost}:3333`;
  return `${baseUrl}/api`;
}

export async function registerWithEmail(data: { name: string; email: string; password: string }) {
  const response = await fetch(`${getApiUrl()}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const responseData = await response.json();

  if (!response.ok) {
    throw new Error(responseData.message || 'Falha ao registrar conta');
  }

  if (responseData.token) {
    const { setToken } = await import('./authStorage');
    await setToken(responseData.token);
  }

  return responseData as { message: string; user: { id: number; name: string; email: string }; token?: string };
}
