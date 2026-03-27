import {View,ScrollView,Text,StyleSheet,TouchableOpacity,Button} from "react-native";
import { useState, useEffect } from "react";
import { useRouter } from "expo-router";

import { loadData, saveData } from "../lib/storage";
import { Expense, Earned, YouOwe, OtherOwe } from "../lib/expenses";

export default function ListExpense() {
  const router = useRouter();

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [earned, setEarned] = useState<Earned[]>([]);
  const [youOwe, setYouOwe] = useState<YouOwe[]>([]);
  const [otherOwe, setOtherOwe] = useState<OtherOwe[]>([]);

  const [loading, setLoading] = useState(true);

  //  Load all data from AsyncStorage
  const loadAll = async () => {
    setLoading(true);

    const exp = await loadData<Expense[]>("expenses") || [];
    const earn = await loadData<Earned[]>("earned") || [];
    const yOwe = await loadData<YouOwe[]>("youOwe") || [];
    const oOwe = await loadData<OtherOwe[]>("otherOwe") || [];

    setExpenses(exp);
    setEarned(earn);
    setYouOwe(yOwe);
    setOtherOwe(oOwe);

    setLoading(false);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleDelete = async (id: number, type: string) => {
    let updatedData: any[] = [];

    switch (type) {
      case "expense":
        updatedData = expenses.filter((e) => e.id !== id);
        setExpenses(updatedData);
        await saveData("expenses", updatedData);
        break;

      case "earned":
        updatedData = earned.filter((e) => e.id !== id);
        setEarned(updatedData);
        await saveData("earned", updatedData);
        break;

      case "youOwe":
        updatedData = youOwe.filter((e) => e.id !== id);
        setYouOwe(updatedData);
        await saveData("youOwe", updatedData);
        break;

      case "otherOwe":
        updatedData = otherOwe.filter((e) => e.id !== id);
        setOtherOwe(updatedData);
        await saveData("otherOwe", updatedData);
        break;
    }
  };

  const renderList = (
    data: any[],
    type: string,
    labelKey: string
  ) => {
    if (data.length === 0) {
      return <Text>No items yet</Text>;
    }

    return data.map((e) => (
      <View key={e.id} style={styles.itemRow}>
        <TouchableOpacity
          style={styles.rowContent}
          onPress={() => {
            const pathname =
              type === "youOwe" || type === "otherOwe"
                ? "/owes"
                : "/addExpense";

            router.push({
              pathname,
              params: { type, id: String(e.id) },
            });
          }}
        >
          <Text>
            {e[labelKey]} - ${e.amount} -{" "}
            {new Date(e.date).toLocaleDateString()}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => handleDelete(e.id, type)}>
          <Text style={styles.deleteText}>X</Text>
        </TouchableOpacity>
      </View>
    ));
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading data...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>All Expenses</Text>
      {renderList(expenses, "expense", "title")}

      <Text style={[styles.title, { marginTop: 30 }]}>
        All Earned
      </Text>
      {renderList(earned, "earned", "title")}

      <Text style={[styles.title, { marginTop: 30 }]}>
        All You Owe
      </Text>
      {renderList(youOwe, "youOwe", "name")}

      <Text style={[styles.title, { marginTop: 30 }]}>
        All Other Owe
      </Text>
      {renderList(otherOwe, "otherOwe", "name")}

      <Button title="Refresh" onPress={loadAll} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  rowContent: {
    flex: 1,
    padding: 10,
  },
  deleteText: {
    color: "#d11a2a",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 10,
  },
});