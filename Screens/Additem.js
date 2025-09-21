import * as React from 'react';
import { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView } from 'react-native';
import styles from './Styles';

export default function Additem() {
  const [message, setMessage] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Tilføj ting</Text>
        <TextInput placeholder="Titel" style={styles.input} />
        <TextInput placeholder="Beskrivelse" style={styles.input} />
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Detaljer</Text>
        <TextInput placeholder="Kategori" style={styles.input} />
        <TextInput placeholder="Antal" keyboardType="numeric" style={styles.input} />
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Handling</Text>
        <Button
          title="Tilføj til kurv"
          onPress={() => setMessage('Produkt tilføjet')}
        />
        {message ? (
          <Text style={{ marginTop: 12, fontWeight: 'bold' }}>{message}</Text>
        ) : null}
      </View>
    </ScrollView>
  );
}
