import React from 'react';
import { ScrollView, Text, View, StyleSheet, Image, Button,Alert } from 'react-native';

const Scroll = () => {
  return (
    <View  style={styles.container}>
    <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={styles.header}>Welcome to ScrollView</Text>

      {/* Paragraph */}
      <Text style={styles.paragraph}>
        ScrollView allows you to create scrollable layouts in React Native.
        You can add text, images, buttons, or any custom components inside it.
      </Text>

      {/* Image */}
      <Image
        source={{ uri: 'https://picsum.photos/300/200' }}
        style={styles.image}
      />

      {/* Some colored boxes */}
      {Array.from({ length: 5 }, (_, i) => (
        <View key={i} style={styles.box}>
          <Text style={styles.boxText}>Box {i + 1}</Text>
        </View>
      ))}

      {/* Button */}
      <View style={styles.buttonWrapper}>
        <Button title="Click Me" onPress={() => Alert.alert('Button Pressed!')} />
      </View>
    </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    padding: 15,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 10,
    textAlign: 'center',
    color: '#333',
  },
  paragraph: {
    fontSize: 16,
    marginVertical: 10,
    color: '#444',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginVertical: 15,
  },
  box: {
    height: 100,
    marginBottom: 10,
    backgroundColor: '#ff8c00',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  boxText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonWrapper: {
    marginVertical: 20,
    alignSelf: 'center',
    width: '50%',
  },
});

export default Scroll;
