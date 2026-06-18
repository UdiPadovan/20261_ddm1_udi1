import { ScrollView, Text, View } from 'react-native';

export default function Screen() {
  const cards = [
    {
      title: 'Desenvolvimento Avançado',
      description:
        'Aprofunde seus conhecimentos em programação, criando sistemas mais completos e profissionais.',
    },
    {
      title: 'Mobile e Interfaces',
      description:
        'Aperfeiçoe suas habilidade para desenvolver aplicativos e interfaces modernas focadas em experiência do usuário.',
    },
    {
      title: 'TCC',
      description:
        'Planeje e desenvolva seu Trabalho de Conclusão de Curso aplicando todos os conhecimentos adquiridos.',
    },
    {
      title: 'Mercado de Trabalho',
      description:
        'Prepare-se para o mercado com projetos reais, portfólio e conhecimentos voltados para empresas.',
    },
  ];

  const horarios = [
  {
    hora: '08:00',
    segunda: 'C.N.W. II',
    terca: 'ING',
    quarta: 'MAT',
    quinta: 'E.A.M.T.',
    sexta: 'E.A.C.N.T.',
  },
  {
    hora: '08:50',
    segunda: 'C.N.W. II',
    terca: 'ING',
    quarta: 'MAT',
    quinta: 'E.A.M.T.',
    sexta: 'E.A.C.N.T.',
  },
  {
    hora: '10:00',
    segunda: 'MAT',
    terca: 'D.D.M.',
    quarta: 'HIST',
    quinta: 'S. WEB II',
    sexta: 'INT COISAS',
  },
  {
    hora: '10:50',
    segunda: 'MAT.',
    terca: 'D.D.M.',
    quarta: 'HIST.',
    quinta: 'S. WEB II',
    sexta: 'INT COISAS',
  },
  {
    hora: '11:40',
    segunda: 'UDIAD',
    terca: 'GCWEB',
    quarta: 'GEO',
    quinta: 'FILOS',
    sexta: 'PDTCC',
  },
  {
    hora: '13:30',
    segunda: 'UDIAD',
    terca: 'GCWEB',
    quarta: 'GEO',
    quinta: 'E.A.C.N.T.',
    sexta: 'PDTCC',
  },
  {
    hora: '14:20',
    segunda: 'E.A.M.T.',
    terca: 'PORT',
    quarta: 'PORT',
    quinta: 'ED. FÍS',
    sexta: '',
  },
  {
    hora: '15:10',
    segunda: '',
    terca: 'PORT',
    quarta: 'PORT',
    quinta: '',
    sexta: '',
  },
];

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: '#a167c9',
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
  3MIN
</Text>

      <Text
  style={{
    color: '#f3e8ff',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
  }}
>
  Consolide suas habilidades, desenvolva grandes projetos e finalize sua
        jornada com um TCC completo.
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
              color: '#e9d5ff',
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
              backgroundColor: '#cdb6e5',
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