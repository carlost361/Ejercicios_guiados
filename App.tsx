import { View, Text, Button, Alert } from 'react-native';


export default function App() {
  return (
    <View>
      <Text>Mi Agenda</Text>
      <Text>Carlos Tapia</Text>
      <Button title="Clases"
        onPress={() => Alert.alert('Clases')} />
      <Button title="Actividades"
        onPress={() => Alert.alert('Actividades')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('recordatorios')} />
    </View>
  );
}
