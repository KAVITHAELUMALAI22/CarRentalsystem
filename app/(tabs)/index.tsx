import { View, Text, Button, Image, ScrollView, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  const logout = async () => {
    await AsyncStorage.removeItem("userToken");
    router.replace("/(auth)/login");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Welcome to SwiftCar Rentals!</Text>

      <Image
        source={{ uri: "https://i.pinimg.com/originals/df/0a/d7/df0ad71d0da0d9dc89b4fbab658c96da.gif" }}
        style={styles.banner}
      />

      <Text style={styles.heading}>About Us</Text>
      <Text style={styles.text}>
        SmarkRent Rentals is a leading car rental service providing reliable and
        affordable vehicles for all your travel needs. Our fleet includes a
        variety of cars to suit every budget and requirement.
      </Text>

      <Text style={styles.heading}>Why Choose Us?</Text>
      <Text style={styles.text}>
        • Wide selection of cars from compact to luxury vehicles.{"\n"}
        • Easy booking and flexible rental periods.{"\n"}
        • Affordable pricing with transparent billing.{"\n"}
        • 24/7 customer support to assist you anytime.
      </Text>

      <Image
        source={{ uri: "https://i.pinimg.com/originals/d4/3c/11/d43c11d76c7db33af616426597e88833.gif" }}
        style={styles.image}
      />

      <Text style={styles.heading}>Our Services</Text>
      <Text style={styles.text}>
        • Daily, weekly, and monthly car rentals{"\n"}
        • Online booking and instant confirmation
      </Text>

      <Button title="Logout" onPress={logout} color="#9d3434ff" />
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f9f9f9" },
  title: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  banner: { width: "100%", height: 200, borderRadius: 12, marginBottom: 20 },
  heading: { fontSize: 22, fontWeight: "700", marginVertical: 12 },
  text: { fontSize: 16, lineHeight: 24, marginBottom: 12 },
  image: { width: "100%", height: 200, borderRadius: 12, marginBottom: 20 },
});
