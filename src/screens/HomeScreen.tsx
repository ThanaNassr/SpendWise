import {Text, View, Pressable, StyleSheet} from "react-native";
import {LinearGradient} from "expo-linear-gradient";

export default function HomeScreen() {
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
      </LinearGradient>

      <View style={styles.bottomSection}>
        <Text style={styles.bottomSectionLabel}>Recent Transactions</Text>
        <Text style={styles.sectionLabel}>Bottom Section Here</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradientContainer: {
    flex: 3,
    paddingHorizontal: 24,
  },
  topSection: {
    flex: 1,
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
    flex: 2,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 48,
  },
  bottomSection: {
    flex: 2,
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,//dont get what this is for? 
    paddingTop: 20,
  },
  bottomSectionLabel: {
    fontSize: 22,
    fontWeight: "500",
    color: "#111827",
    textAlign: "left",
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