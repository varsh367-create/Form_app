import { StyleSheet, Text, View } from 'react-native';
import { useEffect,useState } from 'react';

function WelcomeScreen() {
  const [fetchedMessage, setFetchedMessage] = useState('');

  useEffect(() => {
    axios.get(
      `https://rest-api-e79e5-default-rtdb.firebaseio.com/expenses.json`
    ).then((response) => {
      console.log(response.data);
    });
    
   },[])

  return (
    <View style={styles.rootContainer}>
      <Text style={styles.title}>Welcome!</Text>
      <Text>You authenticated successfully!</Text>
      <Text>{fetchedMessage}</Text>
    </View>
  );
}

export default WelcomeScreen;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
});