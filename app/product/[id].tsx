import { useLocalSearchParams, useNavigation } from "expo-router";
import { useEffect } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// Mesmos dados mock — na prática virá de uma API/store
const MOCK_PRODUCTS: Record<
  string,
  {
    id: string;
    name: string;
    price: number;
    category: string;
    description: string;
  }
> = {
  "1": {
    id: "1",
    name: "Produto Alpha",
    price: 99.9,
    category: "Eletrônicos",
    description:
      "Descrição completa do Produto Alpha. Aqui entram detalhes técnicos, diferenciais e informações relevantes para a decisão de compra.",
  },
  "2": {
    id: "2",
    name: "Produto Beta",
    price: 149.9,
    category: "Acessórios",
    description:
      "Descrição completa do Produto Beta. Aqui entram detalhes técnicos, diferenciais e informações relevantes para a decisão de compra.",
  },
  "3": {
    id: "3",
    name: "Produto Gamma",
    price: 49.9,
    category: "Vestuário",
    description:
      "Descrição completa do Produto Gamma. Aqui entram detalhes técnicos, diferenciais e informações relevantes para a decisão de compra.",
  },
  "4": {
    id: "4",
    name: "Produto Delta",
    price: 299.9,
    category: "Eletrônicos",
    description:
      "Descrição completa do Produto Delta. Aqui entram detalhes técnicos, diferenciais e informações relevantes para a decisão de compra.",
  },
  "5": {
    id: "5",
    name: "Produto Epsilon",
    price: 79.9,
    category: "Casa",
    description:
      "Descrição completa do Produto Epsilon. Aqui entram detalhes técnicos, diferenciais e informações relevantes para a decisão de compra.",
  },
};

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const navigation = useNavigation();
  const product = MOCK_PRODUCTS[id];

  useEffect(() => {
    if (product) {
      navigation.setOptions({ title: product.name });
    }
  }, [product, navigation]);

  if (!product) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Produto não encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.imageBox} />

      <View style={styles.body}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>
          R$ {product.price.toFixed(2).replace(".", ",")}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.descriptionTitle}>Descrição</Text>
        <Text style={styles.description}>{product.description}</Text>

        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Adicionar ao carrinho</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#fff",
  },
  imageBox: {
    width: "100%",
    height: 280,
    backgroundColor: "#f0f0f0",
  },
  body: {
    padding: 24,
    gap: 8,
  },
  category: {
    fontSize: 12,
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    fontWeight: "600",
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111",
  },
  price: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111",
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 16,
  },
  descriptionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  description: {
    fontSize: 15,
    color: "#444",
    lineHeight: 23,
  },
  button: {
    backgroundColor: "#111",
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: "center",
    marginTop: 24,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  notFoundText: {
    fontSize: 16,
    color: "#999",
  },
});
