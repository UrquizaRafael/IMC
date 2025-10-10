import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View, Button } from 'react-native';


export default function App() {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.inpuntContainter}>  
        <Text style={styles.textStyle}>
          Peso en kilogramos de la presona
        </Text>
        <TextInput style={styles.inpuntStyle}
        keyboardType='numeric'/> 
        <Text style={styles.textStyle}>
          Estatura en metros de la presona
        </Text>
        <TextInput style={styles.inpuntStyle}/> 
      </View>
      <View style={styles.commandContainer}>
        <Button title = "Calcular"/>
        <Button title = "Limpiar"/>      
        </View>

        <View style={styles.resultsContanier}>
          <Text>
            El indice de masa corporal de la persona es:
          </Text>
          <Text style={styles.textResultStyle}>
            24.1234
          </Text>
          <Text  style={styles.textResultStyle}>
            Peso normal
          </Text>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    marginVertical: 36,
    marginHorizontal: 24,
    backgroundColor: '#fff',
  },
  inpuntContainter: {
    borderColor: 'gray',
    borderWidth: 1,
    padding: 16,

  },
  textStyle: {
    fontSize: 16,
  },
  inpuntStyle: {
    fontSize: 16,
    borderColor: 'ligth-gray',
    borderWidth: 1,
    marginVertical: 8,
  },
  commandContainer:{
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical:32,
  },
  resultsContanier: {
    borderColor:'ligthgray',
    borderWidth:1,
    padding: 16,
  },
  textResultStyle: {
    fontSize:24,
    fontWeight: 'bold',
    textAlign:'center',
    marginVertical:8,
  },


});