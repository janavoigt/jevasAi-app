import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import React from "react";
import { useNavigation, NavigationProp } from "@react-navigation/native";

type RootStackParamList = {
  Welcome: undefined;
  Home: undefined;
};

export default function WelcomeScreen() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Jevas</Text>
        <Text style={styles.subtitle}>The Future is here, powered by AI!</Text>
      </View>

      <View style={styles.imageContainer}>
        <Image
          source={require("../../assets/images/boteva.png")}
          style={styles.image}
        />
      </View>

      <TouchableOpacity
        onPress={() => navigation.navigate("Home")}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  header: {
    marginBottom: 8,
  },
  title: {
    textAlign: "center",
    fontSize: wp("12%"),
    fontWeight: "700",
    color: "#374151", // gray-700
  },
  subtitle: {
    textAlign: "center",
    letterSpacing: 1,
    color: "#4B5563", // gray-600
    fontSize: wp("4%"),
  },
  imageContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 36,
  },
  image: {
    width: wp("75%"),
    height: wp("75%"),
  },
  button: {
    backgroundColor: "#059669", // emerald-600
    marginHorizontal: 35,
    padding: 16,
    borderRadius: 16,
  },
  buttonText: {
    textAlign: "center",
    fontWeight: "700",
    color: "#ffffff",
    fontSize: wp("6%"),
  },
});
