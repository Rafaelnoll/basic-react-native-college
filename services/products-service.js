import axios from "axios";

export async function fetchProducts() {
  const response = await axios.get("https://fakestoreapi.com/products");

  if (response.status !== 200) {
    throw new Error(`Erro ao buscar produtos: ${response.status}`);
  }

  return response.data;
}

export async function fetchProductsByCategory(category) {
  const encoded = encodeURIComponent(category);
  const response = await axios.get(
    `https://fakestoreapi.com/products/category/${encoded}`,
  );

  if (response.status !== 200) {
    throw new Error(
      `Erro ao buscar categoria "${category}": ${response.status}`,
    );
  }

  return response.data;
}

export async function fetchProductById(id) {
  const response = await axios.get(`https://fakestoreapi.com/products/${id}`);

  if (response.status !== 200) {
    throw new Error(`Produto ${id} não encontrado: ${response.status}`);
  }

  return response.data;
}
