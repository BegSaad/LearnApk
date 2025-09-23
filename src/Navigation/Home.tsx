import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';
import { hp, wp, listenOrientationChange, removeOrientationListener } from '../utils/Responsivesize';
import colors from '../constants/colors';
import CTButton from '../components/CTButton';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from './types';

const Home = () => {
  const navigation=useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [orientation, setOrientation] = React.useState<'portrait' | 'landscape'>(
    hp(100) > wp(100) ? 'portrait' : 'landscape'
  );

  React.useEffect(() => {
    listenOrientationChange({
      setState: ({ orientation }: { orientation: 'portrait' | 'landscape' }) => {
        setOrientation(orientation);
      }
    });

    return () => {
      removeOrientationListener();
    };
  }, []);

  return (
    <View style={styles.container}>

      <Image
source={require("../assets/d.png")}
        style={
          orientation === 'portrait'
            ? { width: wp(80), height: hp(60) }
            : { width: wp(100), height: hp(80) }
        }
        resizeMode="contain"
      />
       <CTButton
        title="Let's Average"
        onPress={() => navigation.navigate('Average')}
        btnStyle={{ backgroundColor: colors.green900,
        
    width: orientation === 'portrait' ? wp(60) : wp(30),
    height: orientation === 'portrait' ? hp(6) : hp(15),
    position: 'absolute',
    top: orientation === 'portrait' ? hp(70) : hp(75),
    right: wp(5),      // 5% distance from right edge
    borderRadius: hp(1),
    elevation:3
        }}
        textStyle={{  fontSize: orientation === 'portrait' ? hp(2.4) : hp(2.2), fontWeight: 'bold' }}
      />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
 
});
