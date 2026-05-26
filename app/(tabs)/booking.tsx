import { useLocalSearchParams, router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export default function BookingPage() {
  const params = useLocalSearchParams();

  const [car, setCar] = useState<any>(null);

  useEffect(() => {
    if (params.car) {
      setCar(JSON.parse(params.car as string));
    }
  }, []);

  const handleConfirmBooking = async () => {
    if (!car) return;

    const booking = {
      car,
      source: params.source,
      destination: params.destination,
      passengers: params.passengers,
      days: params.days,
      startDate: params.startDate,
      endDate: params.endDate,
      totalHours: params.totalHours,
      totalPrice: params.totalPrice,
      time: new Date().toISOString(),
    };

    try {
      const existing = await AsyncStorage.getItem("bookings");
      const bookings = existing ? JSON.parse(existing) : [];

      bookings.push(booking);
      await AsyncStorage.setItem("bookings", JSON.stringify(bookings));

      alert("Booking Confirmed!");

      router.replace("/bookings"); // ⬅ Redirect to bookings history page
    } catch (err) {
      console.log(err);
      alert("Error saving booking");
    }
  };

  if (!car) return null;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Confirm Booking</Text>

      <View style={styles.box}>
        <Text style={styles.heading}>Car Details</Text>
        <Text>{car.brand} {car.model}</Text>
        <Text>Seats: {car.seats}</Text>
        <Text>₹{car.pricePerHour}/hour</Text>
      </View>

      <View style={styles.box}>
        <Text style={styles.heading}>Trip Details</Text>
        <Text>From: {params.source}</Text>
        <Text>To: {params.destination}</Text>
        <Text>Passengers: {params.passengers}</Text>
        <Text>No. of Days: {params.days}</Text>
        <Text>Start: {new Date(params.startDate as string).toLocaleString()}</Text>
        <Text>End: {new Date(params.endDate as string).toLocaleString()}</Text>
      </View>

      <View style={styles.box}>
        <Text style={styles.heading}>Price Details</Text>
        <Text>Total Hours: {params.totalHours}</Text>
        <Text>Total Price: ₹{params.totalPrice}</Text>
      </View>

      <TouchableOpacity style={styles.btn} onPress={handleConfirmBooking}>
        <Text style={styles.btnText}>Confirm Booking</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  box: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  heading: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  btn: {
    backgroundColor: "black",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  btnText: { color: "white", textAlign: "center", fontSize: 18 },
});
