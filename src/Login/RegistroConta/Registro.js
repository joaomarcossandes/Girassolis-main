import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router'; // Importação necessária para voltar

import styles from './RegistroStyles';

export default function Registro() {
  // Campos requeridos pelo backend: username, display_name, email, age, password, confirmPassword
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const router = useRouter(); // Inicializando o roteador

  const API_BASE = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.2.7:5000/api';

  const handleRegister = async () => {
    setErrorMessage(null);

    if (!username || !displayName || !email || !age || !password || !confirmPassword) {
      setErrorMessage('Preencha todos os campos');
      return;
    }

    // Validação simples local
    if (password !== confirmPassword) {
      setErrorMessage('As senhas não conferem');
      return;
    }

    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum)) {
      setErrorMessage('Idade inválida');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username,
          display_name: displayName,
          email,
          age: ageNum,
          password,
          confirmPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const msg = data && data.message ? data.message : 'Erro ao registrar';
        // Se houver erros de validação, backend retorna errors array
        if (data && data.errors && Array.isArray(data.errors)) {
          setErrorMessage(data.errors.join('\n'));
        } else {
          setErrorMessage(msg);
        }
        return;
      }

      console.log('Registro sucesso:', data);
      Alert.alert('Sucesso', 'Conta criada com sucesso');
      // Navegar para login ou para a tela principal
      router.replace('/');
    } catch (err) {
      console.error('Erro ao conectar ao backend:', err);
      setErrorMessage('Erro ao conectar ao servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.logoContainer}>
          <Image
            source={require('../../../assets/images/sunflower.png')}
            style={styles.sunflower}
            resizeMode="contain"
          />
          <Image
            source={require('../../../assets/images/girassolis.png')}
            style={styles.logoText}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>Criar Conta</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Nome de usuário</Text>
          <TextInput
            style={styles.input}
            placeholder="username (apenas letras e números)"
            placeholderTextColor="#BDBDBD"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Nome para exibição</Text>
          <TextInput
            style={styles.input}
            placeholder="Nome completo"
            placeholderTextColor="#BDBDBD"
            value={displayName}
            onChangeText={setDisplayName}
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="exemplo@email.com"
            placeholderTextColor="#BDBDBD"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Idade</Text>
          <TextInput
            style={styles.input}
            placeholder="Sua idade"
            placeholderTextColor="#BDBDBD"
            keyboardType="numeric"
            value={age}
            onChangeText={setAge}
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            placeholderTextColor="#BDBDBD"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Confirmar senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite novamente"
            placeholderTextColor="#BDBDBD"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            autoCapitalize="none"
          />

          {errorMessage ? (
            <Text style={{ color: 'red', marginTop: 10 }}>{errorMessage}</Text>
          ) : null}

          <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.registerButtonText}>Criar conta</Text>
            )}
          </TouchableOpacity>

          {/* Ação adicionada aqui para voltar ao login */}
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.back()}
          >
            <Text style={styles.loginButtonText}>Voltar ao login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}