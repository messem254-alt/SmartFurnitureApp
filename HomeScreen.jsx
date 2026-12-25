
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from "react-native";

const furniture = [
  {
    id: "1",
    name: "Modern Sofa",
    category: "Sofa",
    price: "Rs. 85,000",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500"
  },
  {
    id: "2",
    name: "Wooden Bed",
    category: "Bed",
    price: "Rs. 120,000",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500"
  },
  {
    id: "3",
    name: "Dining Table",
    category: "Table",
    price: "Rs. 65,000",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=500"
  },
  {
    id: "4",
    name: "Comfort Chair",
    category: "Chair",
    price: "Rs. 35,000",
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=500"
  }
];

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState("");

  const categories = [
    "All",
    "Sofa",
    "Bed",
    "Chair",
    "Table"
  ];

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const filteredFurniture = furniture.filter(item => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>FurniSense</Text>
          <Text style={styles.subtitle}>
            Smart Furniture Recommendation
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate("Settings")}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.heading}>
        Find Your Perfect Furniture
      </Text>

      <TextInput
        style={styles.search}
        placeholder="Search furniture..."
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.sectionTitle}>
        Categories
      </Text>

      <View style={styles.categories}>
        {categories.map(category => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category &&
                styles.activeCategory
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category &&
                  styles.activeCategoryText
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>
        Recommended Furniture
      </Text>

      <FlatList
        data={filteredFurniture}
        keyExtractor={item => item.id}
        scrollEnabled={false}
        numColumns={2}
        columnWrapperStyle={styles.row}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No furniture found.
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("Detail", { furniture: item })
            }
          >
            <Image
              source={{ uri: item.image }}
              style={styles.image}
            />

            <Text style={styles.productName}>
              {item.name}
            </Text>

            <Text style={styles.price}>
              {item.price}
            </Text>

            <Text style={styles.viewDetails}>
              View Details →
            </Text>
          </TouchableOpacity>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 16
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25
  },
  logo: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#4F46E5"
  },
  subtitle: {
    color: "#64748B",
    fontSize: 11
  },
  menuIcon: {
    fontSize: 27,
    color: "#4F46E5"
  },
  heading: {
    fontSize: 23,
    fontWeight: "bold",
    marginBottom: 15
  },
  search: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0"
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 15
  },
  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  },
  categoryButton: {
    padding: 10,
    borderRadius: 20,
    backgroundColor: "#E2E8F0"
  },
  activeCategory: {
    backgroundColor: "#4F46E5"
  },
  categoryText: {
    color: "#334155"
  },
  activeCategoryText: {
    color: "white"
  },
  row: {
    justifyContent: "space-between"
  },
  card: {
    width: "48%",
    backgroundColor: "white",
    padding: 10,
    borderRadius: 12,
    marginBottom: 15
  },
  image: {
    width: "100%",
    height: 125,
    borderRadius: 10
  },
  productName: {
    fontWeight: "bold",
    marginTop: 10
  },
  price: {
    color: "#4F46E5",
    marginTop: 5,
    fontWeight: "bold"
  },
  viewDetails: {
    marginTop: 8,
    color: "#64748B"
  },
  empty: {
    padding: 20,
    color: "#64748B"
  }
});
