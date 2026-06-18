import { ScrollView, Text, View } from 'react-native';

export default function Screen() {
 const cards = [
  {
    title: 'Desenvolvimento Mobile',
    description:
      'Crie aplicativos para Android e iOS utilizando React Native e conceitos modernos de desenvolvimento.',
  },
  {
    title: 'Desenvolvimento Web',
    description:
      'Construa aplicações utilizando HTML, CSS, JavaScript e frameworks para web.',
  },
  {
    title: 'Banco de Dados',
    description:
      'Aprenda modelagem, SQL, consultas, relacionamentos e integração com sistemas.',
  },
  {
    title: 'Projetos Integradores',
    description:
      'Desenvolva projetos completos colocando em prática todos os conhecimentos adquiridos durante o curso.',
  },
];

  const horarios = [
  {
    hora: '08:00',
    segunda: 'C.N.W. I',
    terca: 'SIS. WEB I',
    quarta: 'HIST.',
    quinta: 'DDM I',
    sexta: 'BANC. DAD.',
  },
  {
    hora: '08:50',
    segunda: 'C.N.W. I',
    terca: 'SIS. WEB I',
    quarta: 'HIST.',
    quinta: 'DDM I',
    sexta: 'BANC. DAD.',
  },
  {
    hora: '10:00',
    segunda: 'PORT.',
    terca: 'BIO',
    quarta: 'INT. WEB II',
    quinta: 'MAT.',
    sexta: 'L.M.I.S.',
  },
  {
    hora: '10:50',
    segunda: 'PORT.',
    terca: 'BIO',
    quarta: 'INT. WEB II',
    quinta: 'MAT.',
    sexta: 'L.M.I.S.',
  },
  {
    hora: '11:40',
    segunda: 'E.A.C.N.T.',
    terca: 'QUÍM.',
    quarta: 'LAB. PR.C.',
    quinta: 'ING.',
    sexta: 'ING.',
  },
  {
    hora: '13:30',
    segunda: 'E.A.M.T.',
    terca: 'QUÍM.',
    quarta: 'FÍS.',
    quinta: 'ED. FÍS.',
    sexta: 'MAT.',
  },
  {
    hora: '14:20',
    segunda: 'PORT.',
    terca: 'FÍS.',
    quarta: 'LAB. PR.C.',
    quinta: 'ED. FÍS.',
    sexta: 'GEO.',
  },
  {
    hora: '15:10',
    segunda: '',
    terca: '',
    quarta: '',
    quinta: '',
    sexta: 'GEO.',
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
  2MIN
</Text>

      <Text
  style={{
    color: '#e9d5ff',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
  }}
>
  Aprenda desenvolvimento web, mobile, banco de dados e programação através
  de projetos práticos e tecnologias utilizadas no mercado.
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
              color: '#d8b4fe',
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
              backgroundColor: '#d8b4fe',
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