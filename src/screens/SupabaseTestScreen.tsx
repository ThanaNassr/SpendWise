import { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from "react-native";
import { supabase } from "../lib/superbase";

type TestTransaction = {
  id: string;
  title: string;
  amount: number;
  date: string;
};

export default function SupabaseTestScreen() {
  const [rows, setRows] = useState<TestTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const runTest = async () => {
      const { data, error } = await supabase
        .from("transactions")
        .select("*")
        .limit(20);

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      const mapped: TestTransaction[] = (data ?? []).map((row: any) => ({
        id: String(row.id),
        title: String(row.title ?? row.description ?? "Untitled"),
        amount: Number(row.amount ?? 0),
        date: String(row.date ?? row.created_at ?? ""),
      }));

      setRows(mapped);
      setLoading(false);
    };

    runTest();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Supabase Connection Test</Text>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator />
          <Text style={styles.message}>Loading...</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.error}>Error: {error}</Text>
        </View>
      ) : (
        <FlatList
          data={rows}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={<Text style={styles.message}>Connected, but table is empty.</Text>}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.title}>{item.title}</Text>
              <Text>${item.amount}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 60, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 16 },
  center: { alignItems: "center", marginTop: 40 },
  message: { marginTop: 8, color: "#475569" },
  error: { color: "#b91c1c", textAlign: "center" },
  card: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#f1f5f9",
    marginBottom: 10,
  },
  title: { fontWeight: "600" },
  date: { color: "#64748b", marginTop: 4 },
});