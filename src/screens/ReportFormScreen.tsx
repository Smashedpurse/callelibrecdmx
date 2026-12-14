import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { useAuth } from "../context/AuthContext";
import { createReport, updateReport } from "../services/reports";
import { ReportStatus, STATUSES, validateReport } from "../validation";
import { colors, statusColor } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Form">;

export default function ReportFormScreen({ route, navigation }: Props) {
  const { user } = useAuth();
  const editing = route.params?.report;
  const [street, setStreet] = useState(editing?.street ?? "");
  const [status, setStatus] = useState<ReportStatus>(editing?.status ?? "libre");
  const [note, setNote] = useState(editing?.note ?? "");
  const [busy, setBusy] = useState(false);

  const save = async () => {
    const input = { street, status, note };
    const err = validateReport(input);
    if (err) return Alert.alert("Revisa los datos", err);
    if (!user) return;
    setBusy(true);
    try {
      if (editing) await updateReport(editing.id, input);
      else await createReport(input, user.uid);
      navigation.goBack();
    } catch {
      Alert.alert("No se pudo guardar", "Verifica tu conexión o tus permisos.");
    } finally { setBusy(false); }
  };

  return (
    <View style={s.container}>
      <Text style={s.label}>Calle y tramo</Text>
      <TextInput style={s.input} value={street} onChangeText={setStreet} placeholder="Ej. Calle Hamburgo, tramo 3" maxLength={80} />
      <Text style={s.label}>Disponibilidad</Text>
      <View style={s.row}>
        {STATUSES.map((st) => (
          <TouchableOpacity key={st} onPress={() => setStatus(st)}
            style={[s.chip, { borderColor: statusColor[st] }, status === st && { backgroundColor: statusColor[st] }]}>
            <Text style={{ color: status === st ? "#fff" : statusColor[st], fontWeight: "700" }}>{st}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={s.label}>Nota (opcional)</Text>
      <TextInput style={[s.input, { height: 80 }]} value={note} onChangeText={setNote} multiline maxLength={200} />
      <TouchableOpacity style={s.btn} onPress={save} disabled={busy}>
        {busy ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>{editing ? "Guardar cambios" : "Publicar reporte"}</Text>}
      </TouchableOpacity>
    </View>
  );
}
const s = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: colors.white },
  label: { fontWeight: "700", marginBottom: 6, marginTop: 14, color: colors.text },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12, textAlignVertical: "top" },
  row: { flexDirection: "row", gap: 10 },
  chip: { borderWidth: 2, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8 },
  btn: { backgroundColor: colors.primary, padding: 14, borderRadius: 12, alignItems: "center", marginTop: 28 },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
