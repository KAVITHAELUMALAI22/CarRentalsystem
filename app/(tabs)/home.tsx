import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from "react-native";
import { getUser, logoutUser } from "../../src/utils/auth";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    getUser().then(setUser);
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    router.replace('/(auth)/login');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Welcome, {user?.name}</Text>

      <TouchableOpacity style={styles.btn} onPress={handleLogout}>
        <Text style={styles.btnText}>Logout</Text>
      </TouchableOpacity>

      {/* Company Info Section */}
      <Text style={styles.sectionTitle}>About Our Company</Text>
      <Text style={styles.text}>
        We are a premier car rental service dedicated to providing convenient, safe, and affordable travel options. 
        Our fleet includes a variety of vehicles to suit every need, from compact cars to luxury SUVs.
      </Text>

      {/* Company Images */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imageScroll}>
        <Image source={{ uri: 'https://www.fleetroot.com/wp-content/uploads/2020/08/20-features-in-car-rental-software-in-2020-1.jpg' }} style={styles.image} />
        <Image source={{ uri: 'https://jugnoo.io/wp-content/uploads/2021/12/Car-Rental-Management-System-fi.jpg' }} style={styles.image} />
        <Image source={{ uri: 'https://easync.syntacticsinc.com/wp-content/uploads/2022/11/7506746-414x276.png' }} style={styles.image} />
      </ScrollView>

      <Text style={styles.text}>
        Our mission is to make your journey smooth and enjoyable, offering transparent pricing and excellent customer support. 
        We strive to be your go-to choice for car rentals anywhere, anytime.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 20, textAlign: "center" },
  btn: { backgroundColor: "#ef4444", padding: 16, borderRadius: 12, marginBottom: 30, alignSelf: "center" },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  sectionTitle: { fontSize: 22, fontWeight: "700", marginBottom: 10 },
  text: { fontSize: 16, lineHeight: 24, marginBottom: 20 },
  imageScroll: { marginBottom: 20 },
  image: { width: 300, height: 200, borderRadius: 12, marginRight: 15 }
});
