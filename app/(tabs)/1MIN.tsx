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
          letterSpacing: 2,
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
          lineHeight: 24,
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
              color: '#c084fc',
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