import {Text, View, Pressable, StyleSheet, FlatList} from "react-native";
import {LinearGradient} from "expo-linear-gradient";
import {Transaction} from "../types/transaction";
import { useState } from "react"; 
import { getRecentTransactions } from "../services/transactionsService";
import {useEffect} from "react";



export default function HomeScreen() {
  const [data, setTransations] = useState<Transaction[]>([]);
  const [loading , setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadTransactions();
    async function loadTransactions() {
      try {
        const {data, error} = await getRecentTransactions();
        if(data === null || data.length === 0) { 
          console.log("Null Data Returned", data); // security issue but keep for debugging 
          console.log("Supabase error (same response)", error?.message, error?.code, error);
          setError(error?.message ?? "");
          setLoading(true);
        }
        else {
          setTransations(data);
          setLoading(false);
          setError("");

        }
      }
      catch(error: any) { 
        console.log("Error loading transactions:", error);
        setError(error.message);
        setLoading(false);
      }
    }
    
  })

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#FFFFFF", "#D6DAF2", "#9DA6E0", "#2F42BE"]}
        start={{x: 1, y: 0}}
        end={{x: 0, y: 1}}
        style={styles.gradientContainer}
      >
        <View style={styles.topSection}>
          <Pressable style={styles.datePick} onPress={() => console.log("Date Picker Pressed")}>
            <Text style={styles.dateText}>Tues, 19 Feb</Text>
          </Pressable>
        </View>
        <View style={styles.upperSection}>
          <Text style={styles.sectionLabel}>This Month's Spend</Text>
          <Text style={styles.amountText}>$200.03</Text>
          <Text style={styles.deltaText}>52% less than last month</Text>
        </View>
        <Text style={styles.bottomSectionLabel}>Recent Transactions</Text>
        <View style={styles.bottomSection}>
          <FlatList
          data = {data ?? []}
          keyExtractor = {(item) => item.id}
          contentContainerStyle={styles.transactionsOrganizer}
          renderItem = {({item}) => (
            <View style={styles.transactionsList}>
              <View style={styles.transactionLeftItem}>
                <Text style={styles.transactionLeftItemText}>{item.title}</Text>
                <Text style={styles.transactionDateText}>{item.date}</Text>
              </View>
              <View style={styles.transactionRightItem}>
                <Text style={styles.transactionRightItemText}>{item.amount}</Text>
            </View>
          </View>
          )}
          />
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradientContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  topSection: {
    flex: 0.5,
    paddingTop: 64,
    alignItems: "center",
  },
  datePick: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  dateText: {
    fontSize: 25,
    fontWeight: "600",
    color: "#111827",
  },
  upperSection: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingBottom: 30,
  },
  bottomSection: {
    flex: 3,
    justifyContent: "flex-start",
    alignItems: "stretch",
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    borderTopLeftRadius: 70,
    borderTopRightRadius: 70,
    marginTop: 12,
    paddingTop: 20,
    paddingHorizontal: 18,
    overflow: "hidden",
  },
  bottomSectionLabel: {
    fontSize: 22,
    fontWeight: "500",
    color: "#111827",
    textAlign: "left",
  },
  transactionsList:{
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    backgroundColor: "rgba(200, 188, 255, 0.85)",
    borderTopLeftRadius: 90,
    borderTopRightRadius: 90,
    borderBottomLeftRadius: 90,
    borderBottomRightRadius: 90,
    minHeight: 64,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  transactionsOrganizer:{
    width: "100%",
    rowGap: 10,
    paddingHorizontal: 4,
    paddingTop: 20,
  },
  transactionLeftItem:{
    justifyContent: "center",
    alignItems: "flex-start",
    width: "70%",
  },
  transactionRightItem:{
    justifyContent: "center",
    alignItems: "flex-end",
    width: "30%",
  },
  transactionLeftItemText:{
    fontSize: 15,
    fontWeight: "600",
    color: "#0F172A",
    textAlign: "left",
    width: "100%",
    marginBottom: 2,
  },
  transactionRightItemText:{
    fontSize: 15,
    fontWeight: "600",
    color: "#1E3A8A",
    textAlign: "right",
  },
  transactionDateText:{
    fontSize: 10,
    fontWeight: "500",
    color: "#64748B",
    textAlign: "left",
    width: "100%",
  },
  sectionLabel: {
    fontSize: 22,
    fontWeight: "500",
    color: "#111827",
    marginBottom: 8,
    textAlign: "center",
  },
  amountText: {
    fontSize: 40,
    fontWeight: "600",
    color: "#0F172A",
    marginBottom: 10,
    textAlign: "center",
  },
  deltaText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#1E3A8A",
    textAlign: "center",
  },
});