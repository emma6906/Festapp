import * as React from 'react';
import { View, Text, ScrollView } from 'react-native';
import styles from './Styles';

export default function Homescreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Velkommen 👋</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Andre muligheder</Text>
        <Text>Gå til Add Item for at tilføje produkt</Text>
        <Text>Gå til List for at tilføje køb</Text>
      </View>
    </ScrollView>
  );
}
