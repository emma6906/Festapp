import * as React from 'react';
import { View, Text, TextInput, Button, FlatList, ScrollView, TouchableOpacity } from 'react-native';
import styles from './Styles';

export default function List() {
  const [items, setItems] = React.useState([
    { id: '1', title: 'Telt' },
    { id: '2', title: 'Bord' },
  ]);
  const [newItem, setNewItem] = React.useState('');
  const [message, setMessage] = React.useState('');

  const handleAdd = () => {
    const title = newItem.trim();
    if (!title) return;
    setItems(prev => [...prev, { id: Date.now().toString(), title }]);
    setNewItem('');
    setMessage('Produkt tilføjet');
    setTimeout(() => setMessage(''), 2000);
  };

  const handleRemove = (id) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
     
      <View style={styles.card}>
        <Text style={styles.title}>Liste</Text>
        <Text>Tilføj fest artikler til listen herunder.</Text>
      </View>

    
      <View style={styles.card}>
        <Text style={styles.title}>Tilføj nyt element</Text>
        <TextInput
          placeholder="Skriv navn på element"
          style={styles.input}
          value={newItem}
          onChangeText={setNewItem}
          onSubmitEditing={handleAdd}
          returnKeyType="done"
        />
        <Button title="Tilføj" onPress={handleAdd} />
        {message ? <Text style={{ marginTop: 10, fontWeight: '600' }}>{message}</Text> : null}
      </View>

   
      <View style={styles.card}>
        <Text style={styles.title}>Items ({items.length})</Text>
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ flexDirection:'row', alignItems:'center', justifyContent:'space-between', paddingVertical:8 }}>
              <Text>• {item.title}</Text>
              <TouchableOpacity onPress={() => handleRemove(item.id)}>
                <Text style={{ fontWeight:'600' }}>Fjern</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    </ScrollView>
  );
}
