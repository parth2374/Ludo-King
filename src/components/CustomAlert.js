import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';
import LinearGradient from 'react-native-linear-gradient';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { playSound } from '../helpers/SoundUtility';
import LottieView from 'lottie-react-native';
import ComingSoon from '../assets/animation/coming_soon.json';

const iconsSize = RFValue(18);

const CustomAlert = ({ 
  visible, 
  title, 
  message, 
  onConfirm, 
  onCancel, 
  confirmText = 'OK', 
  cancelText = 'Cancel', 
  icon = 'error-outline' 
}) => {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.alertContainer}>
          <LinearGradient
            colors={['#4c669f', '#3b5998', '#192f6a']}
            style={styles.alertBox}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
          >
            {/* Close icon in a circle on the border */}
            <TouchableOpacity 
              style={styles.closeButtonWrapper} 
              onPress={() => {
                playSound('ui');
                if (onConfirm) {
                  onConfirm();
                }
              }}
            >
              <MaterialIcons name="close" color="#fff" size={RFValue(20)} />
            </TouchableOpacity>

            {/* Lottie Animation */}
            <LottieView
              hardwareAccelerationAndroid
              source={ComingSoon}
              autoPlay
              speed={1}
              loop={true}
              style={{ width: iconsSize * 100, height: iconsSize * 15 }}
            />
            <Text style={[styles.message, { fontFamily: 'Philosopher-Bold', marginTop: -40 }]}>{message}</Text>

            <View style={styles.buttonContainer}>
              {onCancel && (
                <TouchableOpacity onPress={onCancel} style={styles.btnContainer}>
                  <LinearGradient
                    colors={['#4c669f', '#3b5998', '#192f6a']}
                    style={styles.button}
                  >
                    <Text style={styles.buttonText}>{cancelText}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              )}

              {onConfirm && (
                <TouchableOpacity 
                  onPress={() => {
                    playSound('ui');
                    onConfirm();
                  }} 
                  style={styles.btnContainer}
                >
                  <LinearGradient
                    colors={['#4c669f', '#3b5998', '#192f6a']}
                    style={styles.button}
                  >
                    <Text style={styles.buttonText}>{confirmText}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              )}
            </View>
          </LinearGradient>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertContainer: {
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#000',
  },
  alertBox: {
    width: 260,
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    elevation: 10,
    borderWidth: 5,
    borderColor: '#d5be3e',
    shadowColor: '#d5be3e',
    shadowOpacity: 0.5,
    shadowOffset: { width: 1, height: 1 },
    shadowRadius: 10,
    position: 'relative'
  },
  closeButtonWrapper: {
    position: 'absolute',
    top: -15,
    right: -15,
    width: 50,
    height: 50,
    borderRadius: 20,
    backgroundColor: '#4c669f',
    borderWidth: 2,
    borderColor: '#d5be3e',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#d5be3e',
    shadowOpacity: 0.5,
    shadowOffset: { width: 1, height: 1 },
    shadowRadius: 10,
  },
  title: {
    fontSize: RFValue(23),
    color: '#fff',
    fontFamily: 'Philosopher-Bold',
    marginVertical: 5,
  },
  message: {
    fontSize: RFValue(14),
    color: '#fff',
    textAlign: 'center',
    marginVertical: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 10,
  },
  btnContainer: {
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#000',
    marginHorizontal: 5,
  },
  button: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#fff',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: RFValue(14),
    fontFamily: 'Philosopher-Bold',
  },
});

export default CustomAlert;