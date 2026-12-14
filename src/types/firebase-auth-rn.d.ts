// Metro resuelve "firebase/auth" a la compilación de React Native de @firebase/auth, que sí exporta
// getReactNativePersistence; los tipos de "firebase/auth" no la incluyen, por lo que se declara aquí.
import type { Persistence } from "firebase/auth";
declare module "firebase/auth" {
  export function getReactNativePersistence(storage: {
    setItem(key: string, value: string): Promise<void>;
    getItem(key: string): Promise<string | null>;
    removeItem(key: string): Promise<void>;
  }): Persistence;
}
