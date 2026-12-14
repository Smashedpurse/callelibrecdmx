import React from "react";
import { ActivityIndicator, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { AuthProvider, useAuth } from "./src/context/AuthContext";
import LoginScreen from "./src/screens/LoginScreen";
import ReportsScreen from "./src/screens/ReportsScreen";
import ReportFormScreen from "./src/screens/ReportFormScreen";
import { Report } from "./src/services/reports";

export type RootStackParamList = {
  Login: undefined;
  Reports: undefined;
  Form: { report?: Report } | undefined;
};
const Stack = createNativeStackNavigator<RootStackParamList>();

function Routes() {
  const { user, loading } = useAuth();
  if (loading) return <View style={{ flex: 1, justifyContent: "center" }}><ActivityIndicator size="large" /></View>;
  return (
    <Stack.Navigator>
      {user ? (
        <>
          <Stack.Screen name="Reports" component={ReportsScreen} options={{ title: "Reportes de estacionamiento" }} />
          <Stack.Screen name="Form" component={ReportFormScreen} options={{ title: "Reporte" }} />
        </>
      ) : (
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <Routes />
        <StatusBar style="auto" />
      </NavigationContainer>
    </AuthProvider>
  );
}
