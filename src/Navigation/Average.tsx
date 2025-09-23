import React from 'react'
import { StyleSheet, Text, View, KeyboardAvoidingView, ScrollView, StatusBar } from 'react-native'
import CTInput from '../components/CTInput'
import CTButton from '../components/CTButton'
import colors from '../constants/colors'
import Footer from '../screen/Footer'
import { SafeAreaView } from 'react-native-safe-area-context'
import { hp, wp, listenOrientationChange, removeOrientationListener } from '../utils/Responsivesize';

const Average = () => {
  const [oldPrice, setOldPrice] = React.useState('')
  const [oldShares, setOldShares] = React.useState('')
  const [newPrice, setNewPrice] = React.useState('')
  const [newShares, setNewShares] = React.useState('')

  const [averagePrice, setAveragePrice] = React.useState<number | null>(null)
  const [totalShares, setTotalShares] = React.useState<number | null>(null)
  const [totalInvestment, setTotalInvestment] = React.useState<number | null>(null)

  const calculateAverage = () => {
    const oPrice = parseFloat(oldPrice) || 0
    const oShares = parseFloat(oldShares) || 0
    const nPrice = parseFloat(newPrice) || 0
    const nShares = parseFloat(newShares) || 0

    const oldAmount = oPrice * oShares
    const newAmount = nPrice * nShares
    const total = oldAmount + newAmount
    const shares = oShares + nShares
    
    

    if (shares === 0) {
      setAveragePrice(0)
      setTotalInvestment(0)
      setTotalShares(0)
    } else {
      setAveragePrice(total / shares)
      setTotalInvestment(total)
      setTotalShares(shares)
    }
  }

  const resetValues = () => {
    setOldPrice('')
    setOldShares('')
    setNewPrice('')
    setNewShares('')
    setAveragePrice(null)
    setTotalShares(null)
    setTotalInvestment(null)
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.yellow600 }}>
      <StatusBar 
        barStyle="dark-content"
        backgroundColor={colors.yellow600}
        translucent={false}
      />

      <KeyboardAvoidingView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer} scrollEnabled>
          <Text style={styles.greeting}>🌸ٱلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ ٱللّٰهِ وَبَرَكَاتُهُ🌸</Text>

          {/* Old Inputs */}
          <Text style={styles.label}>Old Buying Price</Text>
          <CTInput 
            placeholder="Enter Old Buying Price"
            keyboardType="numeric"
            value={oldPrice}
            onChangeText={setOldPrice}
          />

          <Text style={styles.label}>Old Number of Shares</Text>
          <CTInput 
            placeholder="Enter Old Number of Shares"
            keyboardType="numeric"
            value={oldShares}
            onChangeText={setOldShares}
          />
          <Text style={styles.label}>{(parseFloat(oldPrice) || 0) * (parseFloat(oldShares) || 0)}</Text>


          {/* New Inputs */}
          <Text style={styles.label}>New Buying Price</Text>
          <CTInput 
            placeholder="Enter New Buying Price"
            keyboardType="numeric"
            value={newPrice}
            onChangeText={setNewPrice}
          />

          <Text style={styles.label}>New Number of Shares</Text>
          <CTInput 
            placeholder="Enter New Number of Shares"
            keyboardType="numeric"
            value={newShares}
            onChangeText={setNewShares}
          />
          <Text style={styles.label}>{(parseFloat(newPrice) || 0) * (parseFloat(newShares) || 0)}</Text>
         

          {/* Calculate */}
          <CTButton title="Calculate Average Price" onPress={calculateAverage} />

          {averagePrice !== null && (
            <>
              <Text style={styles.resultLabel}>Average Buying Price: <Text style={styles.resultValue}>{averagePrice.toFixed(2)}</Text></Text>
              <Text style={styles.resultLabel}>Total Number of Shares:<Text style={styles.resultValue}> {totalShares}</Text></Text>
              <Text style={styles.resultLabel}>Total Investment:<Text style={styles.resultValue}> {totalInvestment}</Text></Text>
            </>
          )}

          <CTButton title="Reset" onPress={resetValues} />

          <Footer />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default Average

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.yellow600,
    marginBottom: hp(5),
    marginTop: hp(2),
  },
  scrollContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: wp(5),
  },
  greeting: {
    fontSize: hp(3),
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: hp(2),
    textAlign: 'center',
  },
  label: {
    fontSize: hp(2),
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: hp(2),
  },
  resultLabel: {
    fontSize: hp(2),
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: hp(2),
    marginTop: hp(2),
  },
    resultValue: {
    fontSize: hp(2),
    fontWeight: 'bold',
    color: colors.green900,
    marginBottom: hp(2),
    marginTop: hp(2),
  },
  button: {
   // marginTop: hp(1),
    width: wp(90),
    backgroundColor: colors.blue500,
  },
})
