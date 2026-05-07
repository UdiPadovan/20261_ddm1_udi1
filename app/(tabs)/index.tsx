import React from 'react';
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen() {

  const abrirSite = () => {
    Linking.openURL('https://etecitanhaem.cps.sp.gov.br/m-tec-integral-informatica-para-internet/');
  };

  return (
    <View style={styles.background}>

      <ScrollView
        style={styles.background}
        contentContainerStyle={styles.container}
      >

        <Image
          source={require('../../assets/images/pc.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.titulo}>
          Informatica p/ Internet
        </Text>

        <View style={styles.card}>
          <Text style={styles.subtitulo}>
            Um curso focado em aprender e entender os processos de um computador
          </Text>
        </View>

        <TouchableOpacity
          onPress={abrirSite}
          style={styles.botao}
        >
          <Text style={styles.textoBotao}>
            Acessar Plano de Curso
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#161616',
  },

  container: {
    flexGrow: 1,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    width: 300,
    height: 300,
    marginBottom: 10,
  },

  titulo: {
    color: '#6702b9',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 20,
    textAlign: 'center',
  },

  card: {
    backgroundColor: 'rgba(34, 33, 33, 0.25)',
    padding: 20,
    borderRadius: 15,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#6702b9',
  },

  subtitulo: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 28,
  },

  botao: {
    marginTop: 25,
    backgroundColor: '#6702b9',
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 15,

    shadowColor: '#6702b9',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.4,
    shadowRadius: 6,

    elevation: 8,
  },

  textoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});