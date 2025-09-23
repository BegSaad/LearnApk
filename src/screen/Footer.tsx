import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import colors from '../constants/colors'
import { hp } from '../utils/Responsivesize'

const Footer = () => {
  return (
    <View
    style={{height:50,justifyContent:'center',alignItems:'center',backgroundColor:colors.yellow600}}   >
         <Text style={styles.text}>Made with ❤️ by Saad</Text>
    </View>
  )
}

export default Footer

const styles = StyleSheet.create({
  text:{
    color:colors.black,fontSize:16,fontWeight:'bold', 
    marginTop:hp(1),
    elevation:3

  }
})