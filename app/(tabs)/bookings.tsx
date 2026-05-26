import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const load = async () => {
      const data = await AsyncStorage.getItem("bookings");
      if (data) setBookings(JSON.parse(data));
    };
    load();
  }, []);

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={styles.title}>Booking History</Text>

      {bookings.length === 0 ? (
        <Text>No bookings yet.</Text>
      ) : (
        bookings.map((b: any, index) => (
          <View key={index} style={styles.box}>
            <Text style={styles.heading}>
              {b.car.brand} {b.car.model}
            </Text>
            <Text>{b.source} → {b.destination}</Text>
            <Text>Passengers: {b.passengers}</Text>
            <Text>Total Price: ₹{b.totalPrice}</Text>
            <Text style={{ fontSize: 12 }}>
              Booked on: {new Date(b.time).toLocaleString()}
            </Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  box: {
    backgroundColor: "#ddd",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  heading: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
});
