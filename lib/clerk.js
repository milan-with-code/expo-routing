import { ClerkProvider } from "@clerk/clerk-expo";
import * as SecureStore from "expo-secure-store";

export function ClerkWrapper({ children }) {
  const tokenCache = {
    async getToken(key) {
      try {
        return SecureStore.getItemAsync(key);
      } catch (err) {
        return null;
      }
    },
    async saveToken(key, value) {
      try {
        return SecureStore.setItemAsync(key, value);
      } catch (err) {
        return null;
      }
    },
  };

  return (
    <ClerkProvider
      publishableKey={"pk_test_cmljaC1iaXNvbi00My5jbGVyay5hY2NvdW50cy5kZXYk"}
      tokenCache={tokenCache}
    >
      {children}
    </ClerkProvider>
  );
}
