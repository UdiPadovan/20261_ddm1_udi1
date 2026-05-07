import { ScrollView, Text, View } from 'react-native';

export default function Screen() {
  const cards = [
    {
      title: 'Desenvolvimento Mobile',
      description:
        'Aprenda a criar aplicativos para dispositivos móveis utilizando tecnologias como react-native e flutter.',
    },
    {
      title: 'Desenvolvimento Web',
      description:
        'Crie páginas modernas utilizando HTML, CSS e JavaScript com foco em responsividade.',
    },
    {
      title: 'Banco de Dados',
      description:
        'Entenda como armazenar informações usando SQL, tabelas, consultas e relacionamentos.',
    },
    {
      title: 'Projetos Práticos',
      description:
        'Desenvolva sistemas e aplicações para colocar em prática tudo o que foi aprendido.',
    },
  ];

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: '#7e33b7',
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
          letterSpacing: 2,
          textAlign: 'center',
          marginBottom: 15,
        }}
      >
        2MIN
      </Text>

      <Text
        style={{
          color: '#f3e8ff',
          fontSize: 16,
          textAlign: 'center',
          marginBottom: 40,
          lineHeight: 24,
        }}
      >
        Evolua suas habilidades em programação e desenvolvimento de sistemas
        através de projetos e práticas reais.
      </Text>

      {cards.map((card, index) => (
        <View
          key={index}
          style={{
            backgroundColor: '#161616',
            padding: 22,
            borderRadius: 20,
            marginBottom: 20,

            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: 4,
            },
            shadowOpacity: 0.3,
            shadowRadius: 6,

            elevation: 6,
          }}
        >
          <Text
            style={{
              color: '#d8b4fe',
              fontSize: 22,
              fontWeight: 'bold',
              marginBottom: 12,
            }}
          >
            {card.title}
          </Text>

          <Text
            style={{
              color: '#f3e8ff',
              fontSize: 16,
              lineHeight: 24,
            }}
          >
            {card.description}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}