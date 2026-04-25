import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  fetchProducts,
  fetchProductsByCategory,
} from "../services/products-service";

const CATEGORIES = [
  "electronics",
  "jewelery",
  "men's clothing",
  "women's clothing",
];

function formatPrice(price) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function HomeScreen() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    loadProducts();
  }, [selectedCategory]);

  async function loadProducts() {
    setLoading(true);
    try {
      const data = selectedCategory
        ? await fetchProductsByCategory(selectedCategory)
        : await fetchProducts();
      setProducts(data);
    } catch {
      Alert.alert("se ferrou");
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    router.replace("/");
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} onPress={handleLogout}>
          <Text style={styles.headerBtnText}>Sair</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Produtos</Text>

        <TouchableOpacity
          style={styles.headerBtn}
          onPress={() => router.push("/info")}
        >
          <Text style={styles.headerBtnText}>Info</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        style={styles.categoriesList}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        <TouchableOpacity
          style={[styles.chip, !selectedCategory && styles.chipActive]}
          onPress={() => setSelectedCategory(null)}
        >
          <Text
            style={[
              styles.chipText,
              !selectedCategory && styles.chipTextActive,
            ]}
          >
            Todos
          </Text>
        </TouchableOpacity>

        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, selectedCategory === cat && styles.chipActive]}
            onPress={() =>
              setSelectedCategory(selectedCategory === cat ? null : cat)
            }
          >
            <Text
              style={[
                styles.chipText,
                selectedCategory === cat && styles.chipTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#111" />
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/product/${item.id}`)}
              activeOpacity={0.75}
            >
              <Image source={{ uri: item.image }} style={styles.cardImage} />
              <View style={styles.cardBody}>
                <Text style={styles.cardName} numberOfLines={2}>
                  {item.title}
                </Text>
                <Text style={styles.cardPrice}>{formatPrice(item.price)}</Text>
              </View>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.list}
          numColumns={2}
          columnWrapperStyle={styles.row}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#2b2b2b" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#111",
    paddingHorizontal: 16,
    paddingVertical: 14,
    paddingTop: 52,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
  headerBtn: {
    backgroundColor: "#b2b2b2",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  headerBtnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 13,
  },
  categoriesList: {
    height: 80,
    maxHeight: 80,
  },
  filterRow: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
    alignItems: "flex-start",
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#999",
    backgroundColor: "#fff",
  },
  chipActive: {
    backgroundColor: "#b2b2b2",
    borderColor: "#b2b2b2",
  },
  chipText: { color: "#111", fontWeight: "600", fontSize: 13 },
  chipTextActive: { color: "#fff" },

  list: { padding: 12 },
  row: { justifyContent: "space-between" },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 14,
    marginBottom: 14,
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: "#999",
  },
  cardImage: {
    width: "100%",
    height: 130,
    resizeMode: "cover",
  },
  cardBody: { padding: 10, gap: 6 },
  cardName: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111",
    lineHeight: 18,
  },
  cardPrice: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111",
  },
});
