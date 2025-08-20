/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, NativeModules, Button, Image } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { launchImageLibrary } from 'react-native-image-picker';
import { useState } from 'react';

const { MySwiftModule, ImageFilterModule } = NativeModules;
function App() {
  // console.log(NativeModules, NativeModules.MySwiftModule, MySwiftModule, ImageFilterModule, NativeModules.ImageFilterModule)
  const isDarkMode = useColorScheme() === 'dark';

  const [userImage,setUserImage] = useState('');
  const [filterImage,setFilterImage] = useState('');

const applyFilters = async () => {
  try {
    // const imagePath = 'https://plus.unsplash.com/premium_photo-1693227521269-d90b70e3ee06'; // Make sure this is a valid file path on device
    const resultPath = await ImageFilterModule.applyFilters(
      userImage,
      1.2,    // saturation
      0.5,    // hue
      -0.3     // brightness
    );
    console.log('Filtered image path:', resultPath);
    setFilterImage(resultPath)
  } catch (error) {
    console.error('Filter error:', error);
  }
};

    async function changeImage() {
        const options = {
            mediaType: 'photo',
            includeBase64: false,
            maxHeight: 2000,
            maxWidth: 2000,
        };

        // console.log("function")
        const result = await launchImageLibrary(options);

        if (result.didCancel) {
            console.log('User cancelled image picker');
        } else if (result.error) {
            console.log('ImagePicker Error: ', result.error);
        } else {
            const localImagePath = result.assets[0].uri;
            setUserImage(localImagePath)
            // console.log("image", localImagePath)
            // const resultPath = await NativeModules.BackgroundRemover.removeBackground(localImagePath);
            // console.log("Processed image path:", resultPath);
        }
    }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={{height:200}}></View>
      <Button title='select' onPress={changeImage}/>
      { userImage && <Image source={{uri: userImage}} style={{width:200,height:200}}/>}
        <Button title='click' onPress={()=> applyFilters()}/>
          { filterImage && <Image source={{uri: filterImage}} style={{width:200,height:200}}/>}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
