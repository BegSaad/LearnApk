import { StyleSheet, Text, View} from 'react-native'
import React from 'react'
import Main from './src/Navigation/Main'
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      
      <Main />
      
    </GestureHandlerRootView> 
  )
}

export default App

const styles = StyleSheet.create({})