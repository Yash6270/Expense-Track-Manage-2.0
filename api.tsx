import {View,Text,TextInput,Button,StyleSheet} from "react-native";
import { useState } from "react";
import {Picker} from '@react-native-picker/picker';

export default function ApiScreen() {
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("CAD");
  const [converted, setConverted] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const convertCurrency = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        "https://api.exchangerate-api.com/v4/latest/USD"
      );
      const data = await res.json();

      const rate = data.rates[currency];
      const result = parseFloat(amount) * rate;

      setConverted(result);
    } catch (err) {
      setError("Error fetching conversion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Currency Converter</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter amount in USD"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      {/*Drop down for the currency selection from usd to ...*/}
      <Picker
        selectedValue={currency}
        onValueChange={(itemValue) => setCurrency(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Canadian Dollar (CAD)" value="CAD" />
        <Picker.Item label="Indian Rupee (INR)" value="INR" />
        <Picker.Item label="Euro (EUR)" value="EUR" />
        <Picker.Item label="British Pound (GBP)" value="GBP" />
      </Picker>

      <Button title="Convert" onPress={convertCurrency} />

      {loading && <Text>Loading...</Text>}
      {error !== "" && <Text style={styles.error}>{error}</Text>}

      {converted !== null && (
        <Text style={styles.result}>
          Converted: {converted.toFixed(2)} {currency}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
  },
  picker: {
    marginBottom: 10,
  },
  result: {
    marginTop: 20,
    fontSize: 18,
  },
  error: {
    color: "red",
    marginTop: 10,
  },
});