import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import Button from './Button';

function ErrorOverlay({ message,onConfirm}) {
  return (
    <View style={styles.rootContainer}>
          <Text style={[styles.text,styles.title]}>An error occured!</Text>
          <Text style={styles.text}>{message}</Text>
          <Button onPress={onConfirm }>Okay</Button>
    </View>
  );
}

export default ErrorOverlay;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
    text: {
        color:'white',
        textAlign: 'center',
        marginBottom:8
    },
    title: {
      fontSize: 20,
      fontWeight:'bold',
    },
   
});