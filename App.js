import { StatusBar } from 'expo-status-bar';
import { use, useState } from 'react';
import { StyleSheet, Text, TextInput, View, Button } from 'react-native';


export default function App() {
  const [pesoAsText,setPesoAsText] = useState(0);
  const [estaturaAsText,setEstaturaAsText]=useState(0);
  const [ImcAsText, setImcAsText] = useState (" ");
  const [EstadoNutricional, setEstadoNutricional] =useState('');
  
  function IndicedeMasaCorporal(peso, estatura) {
    return peso / (estatura * estatura);
  }

  function determinarEstadoNutricional(Imc){
    if (Imc < 18.5){
      return "Peso bajo";
    }
    if (Imc < 25.0){
      return "Peso normal";
    }
    if (Imc < 30.0){
      return "SobrePeso";
    }if (Imc < 40.0){
      return "Obesidad";
    }
      return "Obesidad extrema";

  }

  function onCalcularButtonTapped (){
    const peso = Number(pesoAsText);
    const estatura =Number(estaturaAsText);
    const Imc = IndicedeMasaCorporal(peso, estatura);
    setImcAsText(Imc.toFixed(4));
    setEstadoNutricional(determinarEstadoNutricional(Imc));
  }
  function onLimpiarButtonTapped(){
    setPesoAsText('');
    setEstaturaAsText('');
    setImcAsText('');
    setEstadoNutricional('');
  }

  return (
    <View style={styles.mainContainer}>
      <View style={styles.inpuntContainter}>  
        <Text style={styles.textStyle}>
          Peso en kilogramos de la presona
        </Text>
        <TextInput style={styles.inpuntStyle}
        keyboardType='numeric'
        onChangeText={setPesoAsText}
        value={pesoAsText}/> 
        <Text style={styles.textStyle}>
          Estatura en metros de la presona
        </Text>
        <TextInput style={styles.inpuntStyle}
        keyboardType='numeric'
        onChangeText={setEstaturaAsText}
        value={estaturaAsText}/> 
      </View>
      <View style={styles.commandContainer}>
        <Button title = "Calcular"
        onPress={onCalcularButtonTapped}/>
        <Button title = "Limpiar"
        onPress={onLimpiarButtonTapped}/>      
        </View>

        <View style={styles.resultsContanier}>
          <Text>
            El indice de masa corporal de la persona es:
          </Text>
          <Text style={styles.textResultStyle}>
            {ImcAsText}
          </Text>
          <Text  style={styles.textResultStyle}>
            {EstadoNutricional}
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