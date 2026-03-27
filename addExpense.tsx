import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";

import { loadData, saveData } from "../lib/storage";
import { Expense, Earned } from "../lib/expenses";

export default function AddExpense() {
  const router = useRouter();
  const { type, id } = useLocalSearchParams();

  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");

  const [earnedTitle, setEarnedTitle] = useState("");
  const [earnedAmount, setEarnedAmount] = useState("");

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const loadItem = async () => {
      if (!type || !id) return;

      const itemId = Number(id);

      if (type === "expense") {
        const expenses = (await loadData<Expense[]>("expenses")) || [];
        const item = expenses.find((e) => e.id === itemId);

        if (item) {
          setExpenseTitle(item.title);
          setExpenseAmount(String(item.amount));
          setIsEditing(true);
        }
      }

      if (type === "earned") {
        const earned = (await loadData<Earned[]>("earned")) || [];
        const item = earned.find((e) => e.id === itemId);

        if (item) {
          setEarnedTitle(item.title);
          setEarnedAmount(String(item.amount));
          setIsEditing(true);
        }
      }
    };

    loadItem();
  }, [type, id]);

  //    Add / Update Expense
  const handleExpense = async () => {
    if (!expenseTitle || !expenseAmount) {
      alert("Fill all fields");
      return;
    }

    let expenses = (await loadData<Expense[]>("expenses")) || [];

    if (isEditing && type === "expense") {
      expenses = expenses.map((e) =>
        e.id === Number(id)
          ? { ...e, title: expenseTitle, amount: Number(expenseAmount) }
          : e
      );
    } else {
      expenses.push({
        id: Date.now(),
        title: expenseTitle,
        amount: Number(expenseAmount),
        date: new Date().toISOString(),
      });
    }

    await saveData("expenses", expenses);

    setExpenseTitle("");
    setExpenseAmount("");

    router.back();
  };


  const handleEarned = async () => {
    if (!earnedTitle || !earnedAmount) {
      alert("Fill all fields");
      return;
    }

    let earned = (await loadData<Earned[]>("earned")) || [];

    if (isEditing && type === "earned") {
      earned = earned.map((e) =>
        e.id === Number(id)
          ? { ...e, title: earnedTitle, amount: Number(earnedAmount) }
          : e
      );
    } else {
      earned.push({
        id: Date.now(),
        title: earnedTitle,
        amount: Number(earnedAmount),
        date: new Date().toISOString(),
      });
    }

    await saveData("earned", earned);

    setEarnedTitle("");
    setEarnedAmount("");

    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        {isEditing && type === "expense" ? "Edit Expense" : "Add Expense"}
      </Text>

      <TextInput
        placeholder="Title"
        style={styles.input}
        value={expenseTitle}
        onChangeText={setExpenseTitle}
      />

      <TextInput
        placeholder="Amount"
        style={styles.input}
        value={expenseAmount}
        onChangeText={setExpenseAmount}
        keyboardType="numeric"
      />

      <Button
        title={isEditing && type === "expense" ? "Update" : "Add"}
        onPress={handleExpense}
      />

      <Text style={[styles.heading, { marginTop: 30 }]}>
        {isEditing && type === "earned" ? "Edit Earned" : "Add Earned"}
      </Text>

      <TextInput
        placeholder="Title"
        style={styles.input}
        value={earnedTitle}
        onChangeText={setEarnedTitle}
      />

      <TextInput
        placeholder="Amount"
        style={styles.input}
        value={earnedAmount}
        onChangeText={setEarnedAmount}
        keyboardType="numeric"
      />

      <Button
        title={isEditing && type === "earned" ? "Update" : "Add"}
        onPress={handleEarned}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
  },
});