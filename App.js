import * as React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View, TextInput } from 'react-native';
import Card from './Card';

const cards = [
  '🚀​',
  '🍀​',
  '🧊​',
  '🌐​',
  '🏰​',
  '🎯​'

];
export default function App() {
  const [texto, setTexto] = React.useState('');


  const [board, setBoard] = React.useState(() => shuffle([...cards, ...cards]));
  const [selectedCards, setSelectedCards] = React.useState([]); // useState recibe un valor inicial
  const [matchedCards, setMatchedCards] = React.useState([]);
  const [score, setScore] = React.useState(0);

  

  React.useEffect(() => {
    if (selectedCards.length < 2) return;
    if (board[selectedCards[0]] === board[selectedCards[1]]){
      setMatchedCards([...matchedCards, ...selectedCards]);
      setSelectedCards([]);
    } else {
      const timeoutId = setTimeout(() => setSelectedCards([]), 1000);
      return () => clearTimeout(timeoutId);
    }
  }, [selectedCards]);

  const handleTapCard = (index) => {
    if (selectedCards.length >= 2 || selectedCards.includes(index)) return;
    setSelectedCards([...selectedCards, index]);
    setScore(score + 1);
  };

  const didPlayerWin = () =>matchedCards.length === board.length;



  return (
    <SafeAreaView style={styles.container}>
      <TextInput style={styles.input} placeholder="Ingrese su nombre" placeholderTextColor={'#ffffff'}  value={texto} onChangeText={text => setTexto(text)}/>
      <Text style={styles.tituloMain}>
        {didPlayerWin() ? 'Congratulation! '+ texto: 'Memory Game'}
      </Text>
      <Text style={styles.titulScore}>Score: {score} </Text>
      


      <View style={styles.board}>
        {board.map((card, index) => { // we iterable each emoji inside the list cards, lo cambiamos a board porque es ahí donde estan duplicadas gracias a la funcion shuffe que creamos
          const isTurnedOver = selectedCards.includes(index) || matchedCards.includes(index);
        return (
          <Card // renderizamos el componente Card  
            key={index}
            isTurnedOver={isTurnedOver}
            onPress={() => handleTapCard(index)}>{card}</Card>
        );
        })}
      </View>
                          
      <StatusBar style="light" />
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'start',
  },
  board: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  titulo:{
    marginTop: 10,
    color: 'white',
    fontWeight: 900,
    fontSize: 22,
    color: 'snow',
    marginVertical: 15
  },
  tituloMain: {
    paddingTop: 60,
    marginTop: 10,
    color: 'white',
    fontWeight: 900,
    fontSize: 22,
    color: 'snow',
  },
  titulScore: {
    marginTop: 10,
    marginBottom: 10,
    
    color: 'white',
    fontWeight: 900,
    fontSize: 22,
    color: 'snow',
  },
  input: {
    height: 40,
    width: 200,
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    marginTop: 50,
    color: 'white',
   
  },
});

/**
 * Returns the array shuffled into a random order.
 * Do not edit this function.
 * 
 * Se iternan todos los elementos del arreglo de derecha a izquierda y se va tomando un index random pero para asegurarnos de que ese index este dentro del rango le pasamos la i mas 1, ya que la i va a llegar hasta el 0, luego ese index ramdom lo añadimos a nuestro arreglo
 */

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--){
    const randomIndex = Math.floor(Math.random() * (i + 1));

    // Swap the elements at i and randomIndex
    [array[i], array[randomIndex]] = [array[randomIndex], array[i]];
  }
  return array;
}

