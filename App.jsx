import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context';
import WelcomeScreen from './src/screens/WelcomeScreen'

const App = () => {
  return (
    <SafeAreaProvider>
    <View style={{flex:1, alignItems:'center', justifyContent:'center'}}>
     <WelcomeScreen />
    </View>
    </SafeAreaProvider>
  )
}

export default App

const styles = StyleSheet.create({})