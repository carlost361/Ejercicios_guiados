import { View, Text, Button, Alert } from 'react-native';


export default function App() {
  return (
    <View>
      <Text>UETS</Text>
      <Text>Menú principal</Text>
      <Button title="OFERTA ACADEMICA"
        onPress={() => Alert.alert('Oferta Academica')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('Horarios')} />
      <Button title="Contactos"
        onPress={() => Alert.alert('Contactos')} />
    </View>
  );
}
