import {useState} from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const MiComponente = () => {
  const [contador, setContador] = useState(0);

  const incrementarContador = () => {
    setContador(contador + 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Contador: {contador}</Text>
      <Button title="Incrementar" onPress={incrementarContador} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  texto: {
    fontSize: 24,
    marginBottom: 20,
  },
});

export default MiComponente;
