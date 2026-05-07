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
          letterSpacing: 2,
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
          lineHeight: 24,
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
              color: '#e9d5ff',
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