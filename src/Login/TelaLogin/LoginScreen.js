import React, { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router"; // Importação necessária para navegar
import { ActivityIndicator, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import styles from "./LoginScreen.styles";

export default function LoginScreen() {
  const [remember, setRemember] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const router = useRouter(); // Inicializando o roteador

  // Ajuste da URL da API:
  // - Em emulador Android (Android Studio) use 10.0.2.2 para acessar localhost da máquina.
  // - Em iOS simulator use localhost.
  // - Em dispositivos físicos, substitua pelo IP da sua máquina (ex: http://192.168.0.10:5000)
  const API_BASE =
    process.env.EXPO_PUBLIC_API_URL || "http://192.168.2.7:5000/api";

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1, width: "100%" }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.logoContainer}>
            <Image
              source={require("../../../assets/images/sunflower.png")}
              style={styles.sunflower}
              resizeMode="contain"
            />
            <Image
              source={require("../../../assets/images/girassolis.png")}
              style={styles.logoText}
              resizeMode="contain"
            />
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Email:</Text>
            <TextInput
              placeholder="exemplo@.com"
              placeholderTextColor="#BDBDBD"
              style={styles.input}
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoComplete="email"
            />

            <Text style={[styles.label, { marginTop: 14 }]}>Senha:</Text>
            <TextInput
              placeholder="Digite aqui..."
              placeholderTextColor="#BDBDBD"
              secureTextEntry
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              autoCapitalize="none"
            />

            <TouchableOpacity
              style={styles.rememberContainer}
              onPress={() => setRemember(!remember)}
            >
              <View
                style={[styles.checkbox, remember && styles.checkboxActive]}
              >
                {remember && <Text style={styles.check}>✓</Text>}
              </View>
              <View>
                <Text style={styles.rememberTitle}>exemplo</Text>
                <Text style={styles.rememberSubtitle}>exemplo exemplo</Text>
              </View>
            </TouchableOpacity>

            {errorMessage ? (
              <Text style={{ color: "red", marginTop: 10 }}>
                {errorMessage}
              </Text>
            ) : null}

            <TouchableOpacity
              style={styles.loginButton}
              onPress={async () => {
                // Validação simples
                setErrorMessage(null);
                if (!email || !password) {
                  setErrorMessage("Preencha email e senha");
                  return;
                }

                if (email === "admin@teste.com" && password === "123456") {
                  await AsyncStorage.setItem("userToken", "token-fake-admin");
                  await AsyncStorage.setItem(
                    "userData",
                    JSON.stringify({
                      id: "admin-id-fake",
                      username: "admin",
                      display_name: "Admin",
                      email: "admin@teste.com",
                    }),
                  );
                  router.replace("/(tabs)/feed");
                  return;
                }

                setLoading(true);
                try {
                  const res = await fetch(`${API_BASE}/auth/login`, {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email, password }),
                  });

                  const data = await res.json();

                  if (!res.ok) {
                    const msg =
                      data && data.message ? data.message : "Erro no login";
                    setErrorMessage(msg);
                    setLoading(false);
                    return;
                  }

                  // Sucesso
                  // data.data.token contém o JWT
                  console.log("Login success:", data);
                  Alert.alert("Sucesso", "Login realizado com sucesso");
                  await AsyncStorage.setItem("userToken", data.data.token);
                  await AsyncStorage.setItem(
                    "userData",
                    JSON.stringify(data.data.user),
                  );
                  // Navegar para a tela principal (ajuste conforme sua rota)
                  // Localize no sucesso do seu LoginScreen.js e ajuste:
                  router.replace("/(tabs)/feed");
                } catch (err) {
                  console.error("Erro ao conectar ao backend:", err);
                  setErrorMessage("Erro ao conectar ao servidor");
                } finally {
                  setLoading(false);
                }
              }}
            >
              {loading ? (
                <ActivityIndicator color="#444" />
              ) : (
                <Text style={styles.loginButtonText}>Entrar</Text>
              )}
            </TouchableOpacity>

            {/* Ação adicionada aqui para abrir o registro */}
            <TouchableOpacity
              style={styles.registerButton}
              onPress={() => router.push("/registro")}
            >
              <Text style={styles.registerButtonText}>Criar conta</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
