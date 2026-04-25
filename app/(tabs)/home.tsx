import { useRouter } from "expo-router";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// Dados mockados — substitua pela sua fonte de dados real
const MOCK_PRODUCTS = [
  { id: "1", name: "Produto Alpha", price: 99.9, category: "Eletrônicos" },
  { id: "2", name: "Produto Beta", price: 149.9, category: "Acessórios" },
  { id: "3", name: "Produto Gamma", price: 49.9, category: "Vestuário" },
  { id: "4", name: "Produto Delta", price: 299.9, category: "Eletrônicos" },
  { id: "5", name: "Produto Epsilon", price: 79.9, category: "Casa" },
];

type Product = (typeof MOCK_PRODUCTS)[number];

function ProductCard({
  product,
  onPress,
}: {
  product: Product;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.cardThumb} />
      <View style={styles.cardBody}>
        <Text style={styles.cardCategory}>{product.category}</Text>
        <Text style={styles.cardName}>{product.name}</Text>
        <Text style={styles.cardPrice}>
          R$ {product.price.toFixed(2).replace(".", ",")}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen() {
  const router = useRouter();

  return (
    <FlatList
      data={MOCK_PRODUCTS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          onPress={() => router.push(`/product/${item.id}`)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
    gap: 12,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#eee",
  },
  cardThumb: {
    width: 90,
    backgroundColor: "#f0f0f0",
  },
  cardBody: {
    flex: 1,
    padding: 14,
    gap: 4,
  },
  cardCategory: {
    fontSize: 11,
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  cardName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111",
  },
  cardPrice: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111",
    marginTop: 4,
  },
});
