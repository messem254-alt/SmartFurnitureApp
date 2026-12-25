
import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet
} from "react-native";

export default function DetailScreen({ route, navigation }) {
  const { furniture } = route.params;

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>

      <Image
        source={{ uri: furniture.image }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.category}>
          {furniture.category}
        </Text>

        <Text style={styles.name}>
          {furniture.name}
        </Text>

        <Text style={styles.price}>
          {furniture.price}
        </Text>

        <Text style={styles.heading}>
          Product Description
        </Text>

        <Text style={styles.description}>
          This furniture product is designed to provide
          comfort, functionality, and style to your living
          space. Explore its design and suitability for
          your interior requirements.
        </Text>

        <Text style={styles.heading}>
          Product Information
        </Text>

        <Text style={styles.info}>
          Product Name: {furniture.name}
        </Text>

        <Text style={styles.info}>
          Category: {furniture.category}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            navigation.navigate("Home")
          }
        >
          <Text style={styles.buttonText}>
            Back to Home
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC"
  },
  back: {
    fontSize: 17,
    color: "#4F46E5",
    margin: 20
  },
  image: {
    width: "100%",
    height: 280,
    resizeMode: "cover"
  },
  content: {
    padding: 20
  },
  category: {
    color: "#4F46E5",
    fontSize: 15
  },
  name: {
    fontSize: 25,
    fontWeight: "bold",
    marginTop: 8
  },
  price: {
    fontSize: 21,
    color: "#4F46E5",
    fontWeight: "bold",
    marginTop: 12
  },
  heading: {
    fontSize: 19,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 10
  },
  description: {
    fontSize: 15,
    color: "#64748B",
    lineHeight: 23
  },
  info: {
    fontSize: 15,
    marginBottom: 10,
    color: "#334155"
  },
  button: {
    backgroundColor: "#4F46E5",
    padding: 15,
    borderRadius: 10,
    marginTop: 25
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold"
  }
});
