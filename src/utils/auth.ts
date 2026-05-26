import AsyncStorage from '@react-native-async-storage/async-storage';

export const registerUser = async (name: string, email: string, password: string) => {
  await AsyncStorage.setItem("user", JSON.stringify({ name, email, password }));
};

export const loginUser = async (email: string, password: string) => {
  const user = await AsyncStorage.getItem("user");
  if (!user) return false;

  const data = JSON.parse(user);
  return data.email === email && data.password === password;
};

export const getUser = async () => {
  const user = await AsyncStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const logoutUser = async () => {
  await AsyncStorage.removeItem("user");
};
