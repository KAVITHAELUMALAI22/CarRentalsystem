import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  Button,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { router } from "expo-router";

export default function CarScreen() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [passengers, setPassengers] = useState("");
  const [days, setDays] = useState("");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [searched, setSearched] = useState(false);

  // Map modal
  const [mapVisible, setMapVisible] = useState(false);
  const [selecting, setSelecting] = useState<"source" | "destination">("source");
  const [selectedCoord, setSelectedCoord] = useState<{ latitude: number; longitude: number } | null>(null);

const cars = [
  { id: 1, brand: "Toyota", model: "Innova", seats: 7, pricePerHour: 250 },
  { id: 2, brand: "Maruti", model: "Swift", seats: 5, pricePerHour: 120 },
  { id: 3, brand: "Hyundai", model: "Creta", seats: 5, pricePerHour: 200 },
  { id: 4, brand: "Mahindra", model: "XUV500", seats: 7, pricePerHour: 300 },
  { id: 5, brand: "Tata", model: "Nexon", seats: 5, pricePerHour: 180 },
  { id: 6, brand: "Honda", model: "City", seats: 5, pricePerHour: 170 },
  { id: 7, brand: "Ford", model: "EcoSport", seats: 5, pricePerHour: 160 },
  { id: 8, brand: "Kia", model: "Seltos", seats: 5, pricePerHour: 210 },
  { id: 9, brand: "Renault", model: "Triber", seats: 7, pricePerHour: 190 },
  { id: 10, brand: "Skoda", model: "Rapid", seats: 5, pricePerHour: 175 },
];

  const filteredCars =
    passengers.trim().length > 0
      ? cars.filter((c) => c.seats >= parseInt(passengers))
      : [];

  const handleSearch = () => {
    if (!source || !destination || !passengers || !days || !startDate || !endDate) {
      alert("Please fill all trip details including source, destination and dates.");
      return;
    }
    setSearched(true);
  };

  const selectCar = (car: any) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffMs = end.getTime() - start.getTime();
    const totalHours = Math.ceil(diffMs / (1000 * 60 * 60));
    const totalPrice = totalHours * car.pricePerHour;

    router.push({
      pathname: "/booking",
      params: {
        car: JSON.stringify(car),
        source,
        destination,
        passengers,
        days,
        startDate,
        endDate,
        totalHours: totalHours.toString(),
        totalPrice: totalPrice.toString(),
      },
    });
  };

  const openMap = (type: "source" | "destination") => {
    setSelecting(type);
    setMapVisible(true);
  };

  const handleMapPress = (e: any) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    setSelectedCoord({ latitude, longitude });

    // For simplicity, we store lat,lng as text
    const locText = `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
    if (selecting === "source") setSource(locText);
    else setDestination(locText);

    setMapVisible(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Trip Details</Text>

      <TouchableOpacity style={styles.input} onPress={() => openMap("source")}>
        <Text>{source || "Select Pickup Location on Map"}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.input} onPress={() => openMap("destination")}>
        <Text>{destination || "Select Drop Location on Map"}</Text>
      </TouchableOpacity>

      <TextInput
        placeholder="No. of Passengers"
        keyboardType="numeric"
        style={styles.input}
        value={passengers}
        onChangeText={setPassengers}
      />

      <TextInput
        placeholder="No. of Days"
        keyboardType="numeric"
        style={styles.input}
        value={days}
        onChangeText={setDays}
      />

      <TextInput
        placeholder="Start Date & Time (YYYY-MM-DD HH:MM)"
        style={styles.input}
        value={startDate}
        onChangeText={setStartDate}
      />

      <TextInput
        placeholder="End Date & Time (YYYY-MM-DD HH:MM)"
        style={styles.input}
        value={endDate}
        onChangeText={setEndDate}
      />

      <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
        <Text style={styles.searchText}>Search Cars</Text>
      </TouchableOpacity>

      {searched && (
        <>
          <Text style={styles.title}>Available Cars</Text>
          {filteredCars.length === 0 ? (
            <Text style={{ color: "red" }}>No cars available for {passengers} passengers.</Text>
          ) : (
            filteredCars.map((car) => (
              <TouchableOpacity key={car.id} onPress={() => selectCar(car)} style={styles.carBox}>
                <Text style={styles.carTitle}>{car.brand} {car.model}</Text>
                <Text>Seats: {car.seats}</Text>
                <Text>₹{car.pricePerHour}/hour</Text>
              </TouchableOpacity>
            ))
          )}
        </>
      )}

      {/* Map Modal */}
      <Modal visible={mapVisible} animationType="slide">
        <MapView
          style={{ flex: 1 }}
          initialRegion={{
            latitude: 12.9716,
            longitude: 77.5946,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
          onPress={handleMapPress}
        >
          {selectedCoord && <Marker coordinate={selectedCoord} />}
        </MapView>
        <Button title="Close Map" onPress={() => setMapVisible(false)} />
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginVertical: 15 },
  input: {
    borderWidth: 1,
    padding: 15,
    borderRadius: 8,
    marginVertical: 8,
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
  },
  searchBtn: {
    backgroundColor: "black",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  searchText: { color: "white", textAlign: "center", fontSize: 18 },
  carBox: {
    backgroundColor: "#eaeaea",
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
  },
  carTitle: { fontSize: 18, fontWeight: "bold" },
});
