import { PermissionsAndroid, Alert } from 'react-native';
import { check, PERMISSIONS } from 'react-native-permissions';
import * as ImagePicker from 'react-native-image-picker';

export const handleImagePicker = async (method) => {
  const options = {
    mediaType: 'photo',
    storageOptions: {
      skipBackup: true,
      path: 'images',
    },
  };

  const granted = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.CAMERA,
    {
      title: 'Mpos App Camera Permission',
      message:
        'Mpos App needs access to your camera ' +
        'so you can take Image of the Item you are adding pictures.',
      buttonNeutral: 'Ask Me Later',
      buttonNegative: 'Cancel',
      buttonPositive: 'OK',
    },
  );

  if (method === ImagePicker.launchImageLibrary || granted === PermissionsAndroid.RESULTS.GRANTED) {
    return new Promise((resolve, reject) => {
      method(options, (response) => {
        if (response.didCancel) {
          resolve({ cancelled: true });
        } else if (response.error) {
          reject(new Error(response.error));
        } else {
          const { fileName, fileSize, height, width, type, uri } = response.assets[0];

          // Validate file type
          const allowedTypes = ['image/png', 'image/jpg', 'image/jpeg'];
          if (!allowedTypes.includes(type)) {
            Alert.alert('Invalid File Type', 'Please select a .png, .jpg, or .jpeg image.');
            resolve({ cancelled: true });
            return;
          }

          // Validate file size (5MB limit)
          const maxFileSize = 5 * 1024 * 1024; // 5MB in bytes
          if (fileSize > maxFileSize) {
            Alert.alert('File Too Large', 'Please select an image smaller than 5MB.');
            resolve({ cancelled: true });
            return;
          }

          resolve({
            fileName: fileName.split('/').pop(),
            fileSize,
            height,
            width,
            type,
            uri,
          });
        }
      });
    });
  } else {
    throw new Error('Camera permission not granted');
  }
};
