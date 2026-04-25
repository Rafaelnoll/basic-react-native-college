import axios from "axios";

export async function login(username, password) {
  const response = await axios.post("https://fakestoreapi.com/auth/login", {
    username,
    password,
  });

  if (response.status >= 200 && response.status <= 299) {
    return response.data;
  }

  throw new Error(`Falha no login: ${response.status}`);
}
