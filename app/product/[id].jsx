import { useLocalSearchParams, useNavigation } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { fetchProductById } from "../../services/products-service";

function formatPrice(price) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function ProductScreen() {
  const { id } = useLocalSearchParams();
  const navigation = useNavigation();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProduct();
  }, [id]);

  async function loadProduct() {
    setLoading(true);
    try {
      const data = await fetchProductById(Number(id));
      setProduct(data);
      navigation.setOptions({ title: data.title.slice(0, 24) + "…" });
    } catch {
      Alert.alert("Erro ao carregar imagem");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Produto não encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={styles.body}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name}>{product.title}</Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Descrição</Text>
        <Text style={styles.description}>{product.description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2b2b2b",
  },
  errorText: {
    color: "#999",
    fontSize: 16,
  },
  container: {
    flexGrow: 1,
    backgroundColor: "#2b2b2b",
    paddingBottom: 40,
  },
  image: {
    width: "100%",
    height: 280,
    resizeMode: "cover",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  body: {
    padding: 24,
    gap: 10,
  },
  category: {
    fontSize: 12,
    fontWeight: "700",
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: "800",
    color: "#fff",
    lineHeight: 28,
  },
  price: {
    fontSize: 24,
    fontWeight: "900",
    color: "#b2b2b2",
  },
  divider: {
    height: 1.5,
    backgroundColor: "#444",
    marginVertical: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  description: {
    fontSize: 15,
    color: "#ccc",
    lineHeight: 24,
  },
});
