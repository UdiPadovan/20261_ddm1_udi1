import { ScrollView, Text, View } from 'react-native';

export default function Screen() {
  const cards = [
    {
      title: 'Hardware',
      description:
        'Aprenda sobre peças do computador, montagem, manutenção preventiva e identificação de componentes.',
    },
    {
      title: 'Sistemas Operacionais',
      description:
        'Entenda o funcionamento do Windows e Linux, gerenciamento de arquivos e comandos básicos.',
    },
    {
      title: 'Programação',
      description:
        'Conheça lógica de programação, criação de algoritmos e desenvolvimento de aplicações simples.',
    },
    {
      title: 'Design Gráfico',
      description:
        'Aprenda a criar designs atraentes e profissionais para web.',
    },
  ];

  const horarios = [
    {
      hora: '08:00',
      segunda: 'ARTES',
      terca: 'BIO',
      quarta: 'A. DIG.',
      quinta: 'ED. FÍS.',
      sexta: 'GEO',
    },
    {
      hora: '08:50',
      segunda: 'ARTES',
      terca: 'BIO',
      quarta: 'A. DIG.',
      quinta: 'ED. FÍS.',
      sexta: 'GEO',
    },
    {
      hora: '10:00',
      segunda: 'P.T.I.C.',
      terca: 'FÍS.',
      quarta: 'QUÍM.',
      quinta: 'ING.',
      sexta: 'MAT.',
    },
    {
      hora: '10:50',
      segunda: 'P.T.I.C.',
      terca: 'FÍS.',
      quarta: 'QUÍM.',
      quinta: 'ING.',
      sexta: 'MAT.',
    },
    {
      hora: '11:40',
      segunda: 'PROG. ALG.',
      terca: 'FILOS.',
      quarta: 'MAT.',
      quinta: 'PORT.',
      sexta: 'MAT.',
    },
    {
      hora: '13:30',
      segunda: 'PROG. ALG.',
      terca: 'WEB I',
      quarta: 'B.DADOS',
      quinta: 'PORT.',
      sexta: 'SOC.',
    },
    {
      hora: '14:20',
      segunda: '',
      terca: 'WEB I',
      quarta: 'B.DADOS',
      quinta: 'PORT.',
      sexta: 'HIST.',
    },
    {
      hora: '15:10',
      segunda: '',
      terca: '',
      quarta: '',
      quinta: 'PORT.',
      sexta: 'HIST.',
    },
  ];

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: '#640ba7',
      }}
      contentContainerStyle={{
        paddingTop: 70,
        paddingBottom: 40,
        paddingHorizontal: 20,
      }}
    >
      <Text
        style={{
          color: '#fff',
          fontSize: 42,
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: 15,
        }}
      >
        1MIN
      </Text>

      <Text
        style={{
          color: '#e9d5ff',
          fontSize: 16,
          textAlign: 'center',
          marginBottom: 40,
        }}
      >
        Aprenda os principais fundamentos da informática de forma simples,
        rápida e prática.
      </Text>

      {cards.map((card, index) => (
        <View
          key={index}
          style={{
            backgroundColor: '#161616',
            padding: 22,
            borderRadius: 20,
            marginBottom: 20,
            elevation: 6,
          }}
        >
          <Text
            style={{
              color: '#c084fc',
              fontSize: 22,
              fontWeight: 'bold',
              marginBottom: 10,
            }}
          >
            {card.title}
          </Text>

          <Text
            style={{
              color: '#f3e8ff',
              fontSize: 16,
            }}
          >
            {card.description}
          </Text>
        </View>
      ))}

      <Text
        style={{
          color: '#fff',
          fontSize: 30,
          fontWeight: 'bold',
          textAlign: 'center',
          marginVertical: 20,
        }}
      >
        Horário Semanal
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View
          style={{
            borderRadius: 18,
            overflow: 'hidden',
            backgroundColor: '#161616',
            marginBottom: 30,
          }}
        >
          {/* Cabeçalho */}

          <View
            style={{
              flexDirection: 'row',
              backgroundColor: '#c084fc',
            }}
          >
            <Text style={styles.hora}>Hora</Text>
            <Text style={styles.coluna}>SEG</Text>
            <Text style={styles.coluna}>TER</Text>
            <Text style={styles.coluna}>QUA</Text>
            <Text style={styles.coluna}>QUI</Text>
            <Text style={styles.coluna}>SEX</Text>
          </View>
                    {horarios.map((item, index) => (
            <View
              key={index}
              style={{
                flexDirection: 'row',
                backgroundColor:
                  index % 2 === 0 ? '#161616' : '#1f1f1f',
              }}
            >
              <Text style={styles.hora}>{item.hora}</Text>

              <Text style={styles.coluna}>{item.segunda}</Text>

              <Text style={styles.coluna}>{item.terca}</Text>

              <Text style={styles.coluna}>{item.quarta}</Text>

              <Text style={styles.coluna}>{item.quinta}</Text>

              <Text style={styles.coluna}>{item.sexta}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </ScrollView>
  );
}

const styles = {
  hora: {
    width: 70,
    color: '#fff',
    textAlign: 'center',
    paddingVertical: 16,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#444',
    fontWeight: 'bold',
    fontSize: 13,
  },

  coluna: {
    width: 95,
    color: '#fff',
    textAlign: 'center',
    paddingVertical: 16,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#444',
    fontSize: 12,
  },
};