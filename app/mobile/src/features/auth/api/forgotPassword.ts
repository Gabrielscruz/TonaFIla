import Constants from 'expo-constants';
import { Platform } from 'react-native';

const LOCALHOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';

function getApiUrl() {
  const debuggerHost = Constants.expoConfig?.hostUri;
  const devHost = debuggerHost ? debuggerHost.split(':')[0] : LOCALHOST;
  const baseUrl = process.env.EXPO_PUBLIC_API_URL ?? `http://${devHost}:3333`;
  return `${baseUrl}/api`;
}

export async function forgotPassword(data: { email: string }) {
  const response = await fetch(`${getApiUrl()}/auth/forgot-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const responseData = await response.json();

  if (!response.ok) {
    throw new Error(responseData.message || 'Falha ao enviar código de recuperação.');
  }

  return responseData as { message: string };
}
