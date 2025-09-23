
import React from 'react'
import { StyleSheet, Text, View, KeyboardAvoidingView, ScrollView, StatusBar, Platform } from 'react-native'
import CTInput from '../components/CTInput'
import CTButton from '../components/CTButton'
import colors from '../constants/colors'
import Footer from '../screen/Footer'
import { SafeAreaView } from 'react-native-safe-area-context'
import { hp, wp } from '../utils/Responsivesize';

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

      <KeyboardAvoidingView style={styles.container}
      
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20} // adjust if needed
  >
        <ScrollView contentContainerStyle={styles.scrollContainer}
           showsVerticalScrollIndicator={false}
           showsHorizontalScrollIndicator={false}
           
        scrollEnabled>
          <Text style={styles.greeting}>
            🌸 ٱلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ ٱللّٰهِ وَبَرَكَاتُهُ 🌸
          </Text>

          {/* Old Inputs */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Old Investment</Text>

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

            <Text style={styles.resultSmall}>
              Old Amount: {(parseFloat(oldPrice) || 0) * (parseFloat(oldShares) || 0)}
            </Text>
          </View>

          {/* New Inputs */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>New Investment</Text>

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

            <Text style={styles.resultSmall}>
              New Amount: {(parseFloat(newPrice) || 0) * (parseFloat(newShares) || 0)}
            </Text>
          </View>

          {/* Buttons */}
          <CTButton title="Calculate Average Price" onPress={calculateAverage} style={styles.button} />

          {averagePrice !== null && (
            <View style={styles.cardResult}>
              <Text style={styles.resultLabel}>
                Average Buying Price: <Text style={styles.resultValue}>{averagePrice.toFixed(2)}</Text>
              </Text>
              <Text style={styles.resultLabel}>
                Total Shares: <Text style={styles.resultValue}>{totalShares}</Text>
              </Text>
              <Text style={styles.resultLabel}>
                Total Investment: <Text style={styles.resultValue}>{totalInvestment}</Text>
              </Text>
            </View>
          )}

          <CTButton title="Reset" onPress={resetValues} style={[styles.button, styles.resetButton]} />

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
  },
  scrollContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: wp(5),
  },
  greeting: {
    fontSize: hp(2.3),
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: hp(3),
    textAlign: 'center',
  },
  card: {
    width: wp(90),
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: wp(4),
    marginBottom: hp(2),
    elevation: 3, // shadow for Android
    shadowColor: '#000', // shadow for iOS
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardResult: {
    width: wp(90),
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: wp(4),
    marginTop: hp(2),
    marginBottom: hp(2),
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  sectionTitle: {
    fontSize: hp(2.2),
    fontWeight: 'bold',
    color: colors.blue500,
    marginBottom: hp(1.5),
  },
  label: {
    fontSize: hp(1.8),
    fontWeight: '500',
    color: colors.black,
    marginBottom: hp(1),
    marginTop: hp(1),
  },
  resultSmall: {
    fontSize: hp(1.8),
    fontWeight: 'bold',
    color: colors.green900,
    marginTop: hp(1),
    textAlign: 'right',
  },
  resultLabel: {
    fontSize: hp(2),
    fontWeight: '600',
    color: colors.black,
    marginBottom: hp(1.5),
  },
  resultValue: {
    fontSize: hp(2),
    fontWeight: 'bold',
    color: colors.green900,
  },
  button: {
    width: wp(90),
    marginTop: hp(2),
  },
  resetButton: {
    backgroundColor: colors.red900,
  },
})
