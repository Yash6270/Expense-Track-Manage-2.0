import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";

import { loadData, saveData } from "../lib/storage";
import { YouOwe, OtherOwe } from "../lib/expenses";

export default function Owes() {
  const router = useRouter();
  const { type, id } = useLocalSearchParams();

  const [youNameTitle, setYouNameTitle] = useState("");
  const [youOweAmount, setYouOweAmount] = useState("");

  const [otherNameTitle, setOtherNameTitle] = useState("");
  const [otherOweAmount, setOtherOweAmount] = useState("");

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const loadItem = async () => {
      if (!type || !id) return;

      const itemId = Number(id);

      if (type === "youOwe") {
        const youOwe = (await loadData<YouOwe[]>("youOwe")) || [];
        const item = youOwe.find((e) => e.id === itemId);

        if (item) {
          setYouNameTitle(item.name);
          setYouOweAmount(String(item.amount));
          setIsEditing(true);
        }
      }

      if (type === "otherOwe") {
        const otherOwe = (await loadData<OtherOwe[]>("otherOwe")) || [];
        const item = otherOwe.find((e) => e.id === itemId);

        if (item) {
          setOtherNameTitle(item.name);
          setOtherOweAmount(String(item.amount));
          setIsEditing(true);
        }
      }
    };

    loadItem();
  }, [type, id]);

  //  Add / Update You Owe
  const handleYouOwe = async () => {
    if (!youNameTitle || !youOweAmount) {
      alert("Fill all fields");
      return;
    }

    let youOwe = (await loadData<YouOwe[]>("youOwe")) || [];

    if (isEditing && type === "youOwe") {
      youOwe = youOwe.map((e) =>
        e.id === Number(id)
          ? { ...e, name: youNameTitle, amount: Number(youOweAmount) }
          : e
      );
    } else {
      youOwe.push({
        id: Date.now(),
        name: youNameTitle,
        amount: Number(youOweAmount),
        date: new Date().toISOString(), // important
      });
    }

    await saveData("youOwe", youOwe);

    setYouNameTitle("");
    setYouOweAmount("");

    router.back();
  };

  //  Add / Update Other Owe
  const handleOtherOwe = async () => {
    if (!otherNameTitle || !otherOweAmount) {
      alert("Fill all fields");
      return;
    }

    let otherOwe = (await loadData<OtherOwe[]>("otherOwe")) || [];

    if (isEditing && type === "otherOwe") {
      otherOwe = otherOwe.map((e) =>
        e.id === Number(id)
          ? { ...e, name: otherNameTitle, amount: Number(otherOweAmount) }
          : e
      );
    } else {
      otherOwe.push({
        id: Date.now(),
        name: otherNameTitle,
        amount: Number(otherOweAmount),
        date: new Date().toISOString(),
      });
    }

    await saveData("otherOwe", otherOwe);

    setOtherNameTitle("");
    setOtherOweAmount("");

    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>You Owe</Text>

      <TextInput
        placeholder="Name"
        style={styles.input}
        value={youNameTitle}
        onChangeText={setYouNameTitle}
      />

      <TextInput
        placeholder="Amount"
        style={styles.input}
        value={youOweAmount}
        onChangeText={setYouOweAmount}
        keyboardType="numeric"
      />

      <Button
        title={isEditing && type === "youOwe" ? "Update" : "Add"}
        onPress={handleYouOwe}
      />

      <Text style={[styles.heading, { marginTop: 30 }]}>
        Other Owe You
      </Text>

      <TextInput
        placeholder="Name"
        style={styles.input}
        value={otherNameTitle}
        onChangeText={setOtherNameTitle}
      />

      <TextInput
        placeholder="Amount"
        style={styles.input}
        value={otherOweAmount}
        onChangeText={setOtherOweAmount}
        keyboardType="numeric"
      />

      <Button
        title={isEditing && type === "otherOwe" ? "Update" : "Add"}
        onPress={handleOtherOwe}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
  },
});