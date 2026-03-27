// app/tabs/index.tsx
import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useIsFocused } from "@react-navigation/native";
import { useEffect, useState } from "react";


import { loadData } from "../../lib/storage";
import { Expense, Earned, YouOwe, OtherOwe } from "../../lib/expenses";
export default function Home() {
  const router = useRouter();
  const isFocused = useIsFocused();

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [earned, setEarned] = useState<Earned[]>([]);
  const [youOwe, setYouOwe] = useState<YouOwe[]>([]);
  const [otherOwe, setOtherOwe] = useState<OtherOwe[]>([]);

  const [totalSpent, setTotalSpent] = useState(0);
  const [totalEarned, setTotalEarned] = useState(0);
  const [totalYouOwe, setTotalYouOwe] = useState(0);
  const [totalOtherOwe, setTotalOtherOwe] = useState(0);

  // Loads data whenever screen is focused
  useEffect(() => {
    const loadAll = async () => {
      const exp = (await loadData<Expense[]>("expenses")) || [];
      const earn = (await loadData<Earned[]>("earned")) || [];
      const yOwe = (await loadData<YouOwe[]>("youOwe")) || [];
      const oOwe = (await loadData<OtherOwe[]>("otherOwe")) || [];

      setExpenses(exp);
      setEarned(earn);
      setYouOwe(yOwe);
      setOtherOwe(oOwe);

      // Calculate totals for spent,earned and owes
      setTotalSpent(exp.reduce((sum, e) => sum + e.amount, 0));
      setTotalEarned(earn.reduce((sum, e) => sum + e.amount, 0));
      setTotalYouOwe(yOwe.reduce((sum, e) => sum + e.amount, 0));
      setTotalOtherOwe(oOwe.reduce((sum, e) => sum + e.amount, 0));
    };

    loadAll();
  }, [isFocused]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expense Track & Manage</Text>

      <View style={styles.summaryContainer}>
        <Text>Total Spent: ${totalSpent}</Text>
        <Text>Total Earned: ${totalEarned}</Text>
        <Text>Total Saved: ${totalEarned - totalSpent}</Text>
        <Text>Total Owe: ${totalOtherOwe - totalYouOwe}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <View style={{ marginBottom: 10 }}>
          <Button
            title="Add Expenses & Earn"
            onPress={() =>
              router.push({ pathname: "/addExpense", params: { from: "home" } })
            }
          />
        </View>

        <View style={{ marginBottom: 10 }}>
          <Button
            title="List Expenses, Earn & Owes"
            onPress={() => router.push("/listExpense")}
          />
        </View>

        <View style={{ marginBottom: 10 }}>
          <Button title="Owes" onPress={() => router.push("/owes")} />
        </View>

        <View style={{ marginBottom: 10 }}>
          <Button title="About" onPress={() => router.push("/info")} />
        </View>

       <View style={{ marginBottom: 10 }}>
         <Button
           title="Currency Converter"
           onPress={() => router.push("/api")}
         />
       </View>


      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  summaryContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    marginBottom: 150,
  },
  buttonContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    height: 150,
  },
});