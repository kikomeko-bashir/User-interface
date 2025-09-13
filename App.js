import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import MyToggleSwitch from './App/components/toggle';
import Card from './App/components/card';

export default function App() {
  return (
    <View style={styles.container}>
      <MyToggleSwitch />
      <Card title="Red jacket for sale" subTitle="$100" image={require('./assets/kikooo.jpg')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    
    
  },
});
