import * as react from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';

export default function Card({onPress, isTurnedOver, children}){ // children will be a text
    return (
        // hay un estilo para cuando la tarjeta esta girada o no 
        <Pressable style={isTurnedOver ? styles.CardUp : styles.CardDown} onPress={onPress}> 
        {isTurnedOver ? (
            <Text style={styles.text}>{children}</Text>
        ) : (
            <Text style={styles.text}>?</Text>  
        )}
        </Pressable>
    );
}

const styles = StyleSheet.create({ // objeto de clases 
    CardUp: {
        width: 100,
        height: 100,
        margin: 10,
        borderColor: '#334155',
        borderRadius: '25%',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1e293b'

    },
    CardDown: {
        width: 100,
        height: 100,
        margin: 10,
        borderWidth: 10,
        borderColor: '#334155',
        borderRadius: '25%',
        backgroundColor: '#1e293b',
        alignItems: 'center',
        justifyContent: 'center'
    },
    text: {
        fontSize: 46,
        color: '#334155',
        fontWeight: 900
    }

})