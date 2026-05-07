import { Text, View } from 'react-native';

export default function Screen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#7e33b7',
        paddingTop: 80,
        paddingHorizontal: 25,
      }}
    >
      <Text
        style={{
          color: '#fff',
          fontSize: 42,
          fontWeight: 'bold',
          letterSpacing: 2,
          textAlign: 'center',
          marginBottom: 80,
        }}
      >
        2MIN
      </Text>

      <View
        style={{
          backgroundColor: '#161616',
          padding: 25,
          borderRadius: 20,
          overflow: 'hidden',
        }}
      >
        <Text
          style={{
            color: '#f3e8ff',
            fontSize: 18,
            textAlign: 'center',
            lineHeight: 28,
          }}
        >
          Aqui você melhorará sua habilidade de programação.
        </Text>
      </View>
    </View>
  );
}