# FakeStore App 🛍️

Aplicativo mobile desenvolvido com [Expo](https://expo.dev) e React Native, consumindo a [Fake Store API](https://fakestoreapi.com).

## Pré-requisitos

- [Node.js](https://nodejs.org) 18 ou superior
- [Expo Go](https://expo.dev/go) instalado no celular (Android ou iOS), ou um emulador configurado

## Como iniciar

1. **Instale as dependências**

   ```bash
   npm install
   ```

2. **Inicie o servidor de desenvolvimento**

   ```bash
   npx expo start
   ```

3. **Abra o app** — após o servidor iniciar, você verá um QR code no terminal. Escolha uma das opções:
   - **Celular físico**: abra o Expo Go e escaneie o QR code
   - **Emulador Android**: pressione `a` no terminal (requer [Android Studio](https://docs.expo.dev/workflow/android-studio-emulator/))
   - **Simulador iOS**: pressione `i` no terminal (requer Xcode, apenas macOS)

## Credenciais de teste

Use qualquer usuário da Fake Store API. Para ver os usuários disponíveis:

```
GET https://fakestoreapi.com/users
```

Exemplo de credenciais válidas:

- **Username:** `johnd`
- **Password:** `m38rmF$`

## Estrutura do projeto

```
app/
├── index.tsx          # Tela de login
├── home.tsx           # Listagem de produtos
├── info.tsx           # Informações do grupo
└── product/
    └── [id].tsx       # Detalhes do produto
services/
├── auth-service.ts    # Login e listagem de usuários
└── products-service.ts# Produtos e categorias
```

## Scripts disponíveis

| Comando                  | Descrição                            |
| ------------------------ | ------------------------------------ |
| `npm install`            | Instala as dependências              |
| `npx expo start`         | Inicia o servidor de desenvolvimento |
| `npx expo start --clear` | Inicia limpando o cache              |
| `npx expo run:android`   | Compila e roda no Android            |
| `npx expo run:ios`       | Compila e roda no iOS                |
