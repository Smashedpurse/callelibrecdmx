import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { useAuth } from "../context/AuthContext";
import { validateCredentials } from "../validation";
import { colors } from "../theme";

export default function LoginScreen() {
  const { login, register } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    const err = validateCredentials(email, password);
    if (err) return Alert.alert("Datos incompletos", err);
    setBusy(true);
    try {
      if (isRegister) await register(email, password);
      else await login(email, password);
    } catch {
      // Mensaje genérico: no revela si el correo existe.
      Alert.alert("No se pudo continuar", "Verifica tus datos e inténtalo de nuevo.");
    } finally { setBusy(false); }
  };

  return (
    <View style={s.container}>
      <Text style={s.title}>CalleLibreCDMX</Text>
      <Text style={s.sub}>{isRegister ? "Crear cuenta" : "Iniciar sesión"}</Text>
      <TextInput style={s.input} placeholder="Correo electrónico" autoCapitalize="none"
        keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput style={s.input} placeholder="Contraseña (mínimo 8 caracteres)" secureTextEntry
        value={password} onChangeText={setPassword} />
      <TouchableOpacity style={s.btn} onPress={submit} disabled={busy}>
        {busy ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>{isRegister ? "Registrarme" : "Iniciar sesión"}</Text>}
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setIsRegister(!isRegister)}>
        <Text style={s.link}>{isRegister ? "¿Ya tienes cuenta? Inicia sesión" : "¿No tienes cuenta? Regístrate"}</Text>
      </TouchableOpacity>
    </View>
  );
}
const s = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: colors.white },
  title: { fontSize: 26, fontWeight: "700", textAlign: "center", color: colors.text },
  sub: { textAlign: "center", color: colors.muted, marginBottom: 24, marginTop: 6 },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12, marginBottom: 12 },
  btn: { backgroundColor: colors.primary, padding: 14, borderRadius: 12, alignItems: "center", marginTop: 4 },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  link: { color: colors.primary, textAlign: "center", marginTop: 18, fontWeight: "600" },
});
