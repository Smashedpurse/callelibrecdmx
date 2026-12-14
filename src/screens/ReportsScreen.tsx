import React, { useEffect, useLayoutEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { useAuth } from "../context/AuthContext";
import { Report, subscribeReports, deleteReport } from "../services/reports";
import { colors, statusColor } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Reports">;

export default function ReportsScreen({ navigation }: Props) {
  const { user, logout } = useAuth();
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={logout}><Text style={{ color: colors.primary, fontWeight: "600" }}>Salir</Text></TouchableOpacity>
      ),
    });
  }, [navigation, logout]);

  useEffect(() => {
    const unsub = subscribeReports(
      (r) => { setReports(r); setLoading(false); },
      () => { setLoading(false); Alert.alert("Error", "No se pudieron cargar los reportes."); }
    );
    return unsub;
  }, []);

  const confirmDelete = (r: Report) =>
    Alert.alert("Eliminar reporte", `¿Eliminar el reporte de “${r.street}”?`, [
      { text: "Cancelar", style: "cancel" },
      { text: "Eliminar", style: "destructive",
        onPress: async () => {
          try { await deleteReport(r.id); }
          catch { Alert.alert("No permitido", "Solo puedes eliminar tus propios reportes."); }
        } },
    ]);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color={colors.primary} />;

  return (
    <View style={s.container}>
      <FlatList
        data={reports}
        keyExtractor={(r) => r.id}
        ListEmptyComponent={<Text style={s.empty}>Aún no hay reportes. Agrega el primero.</Text>}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        renderItem={({ item }) => {
          const mine = item.userId === user?.uid;
          return (
            <View style={[s.card, { borderLeftColor: statusColor[item.status] }]}>
              <Text style={s.street}>{item.street}</Text>
              <Text style={{ color: statusColor[item.status], fontWeight: "700" }}>
                {item.status.toUpperCase()}
              </Text>
              {!!item.note && <Text style={s.note}>{item.note}</Text>}
              <Text style={s.meta}>
                {item.createdAt ? item.createdAt.toLocaleString() : "Enviando…"}{mine ? " · tuyo" : ""}
              </Text>
              {mine && (
                <View style={s.row}>
                  <TouchableOpacity onPress={() => navigation.navigate("Form", { report: item })}>
                    <Text style={s.edit}>Editar</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => confirmDelete(item)}>
                    <Text style={s.del}>Eliminar</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          );
        }}
      />
      <TouchableOpacity style={s.fab} onPress={() => navigation.navigate("Form", {})}>
        <Text style={s.fabText}>+ Reportar</Text>
      </TouchableOpacity>
    </View>
  );
}
const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  card: { backgroundColor: colors.white, borderRadius: 12, padding: 14, marginBottom: 12, borderLeftWidth: 6 },
  street: { fontSize: 16, fontWeight: "700", color: colors.text },
  note: { color: colors.text, marginTop: 4 },
  meta: { color: colors.muted, fontSize: 12, marginTop: 6 },
  row: { flexDirection: "row", gap: 24, marginTop: 10 },
  edit: { color: colors.primary, fontWeight: "700" },
  del: { color: colors.red, fontWeight: "700" },
  empty: { textAlign: "center", color: colors.muted, marginTop: 40 },
  fab: { position: "absolute", right: 16, bottom: 24, backgroundColor: colors.primary, paddingHorizontal: 20, paddingVertical: 14, borderRadius: 28 },
  fabText: { color: "#fff", fontWeight: "700" },
});
