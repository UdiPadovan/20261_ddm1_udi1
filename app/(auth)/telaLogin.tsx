import React, { useState } from 'react';
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { router } from 'expo-router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase/services';

export default function TelaLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Erro', 'As senhas não coincidem.');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Erro', 'A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    try {
      setLoading(true);

      await createUserWithEmailAndPassword(auth, email, password);

      Alert.alert('Sucesso', 'Conta criada com sucesso!');

      router.replace('/(tabs)/home');
    } catch (error: any) {
      let mensagem = 'Erro ao criar conta.';

      switch (error.code) {
        case 'auth/email-already-in-use':
          mensagem = 'Este e-mail já está em uso.';
          break;

        case 'auth/invalid-email':
          mensagem = 'E-mail inválido.';
          break;

        case 'auth/weak-password':
          mensagem = 'Senha muito fraca.';
          break;
      }

      Alert.alert('Erro', mensagem);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro</Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TextInput
        style={styles.input}
        placeholder="Confirmar senha"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={handleRegister}
        disabled={loading}
      >
        <Text style={styles.textoBotao}>
          {loading ? 'Criando conta...' : 'Criar conta'}
        </Text>
      </TouchableOpacity>

      {/* BOTÃO JÁ TEM LOGIN */}
      <TouchableOpacity
        onPress={() => router.push('/')}
        style={styles.botaoSecundario}
      >
        <Text style={styles.textoSecundario}>
          Já tem conta? Entrar
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: '#161616',
  },

  titulo: {
    fontSize: 30,
    color: '#6702b9',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
  },

  input: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
  },

  botao: {
    backgroundColor: '#6702b9',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },

  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 18,
  },

  botaoSecundario: {
    marginTop: 20,
    alignItems: 'center',
  },

  textoSecundario: {
    color: '#aaa',
    fontSize: 14,
  },
});