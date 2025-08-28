import { ClerkProvider, useAuth } from '@clerk/clerk-expo';
import { tokenCache } from '@clerk/clerk-expo/token-cache';
import { Stack } from 'expo-router';

export default function RootLayout() {

  return (
    <ClerkProvider tokenCache={tokenCache} publishableKey='pk_test_cmljaC1iaXNvbi00My5jbGVyay5hY2NvdW50cy5kZXYk'>
      <InitialLayout />
    </ClerkProvider>
  )
}


const InitialLayout = () => {
  const { isSignedIn } = useAuth();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!isSignedIn}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  )
}


