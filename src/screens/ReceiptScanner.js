import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  Image,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
} from 'react-native';
import * as ImagePicker from 'react-native-image-picker';
import axios from "axios";
import { handleImagePicker } from "../common/HandleImagePicker";
import BankDropDown from './BankDropDown';
import { processImageForCBE, processImageForTelBirr } from './ImageProcessingFunctions';

const banks = [
  { id: 1, name: 'Commercial Bank of Ethiopia' },
  { id: 2, name: 'Dashen Bank' },
  { id: 3, name: 'Awash Bank' },
  { id: 4, name: 'Bank of Abyssinia' },
  { id: 5, name: 'Nib International Bank' },
  { id: 6, name: 'Hibret Bank' },
  { id: 7, name: 'Wegagen Bank' },
  { id: 8, name: 'Cooperative Bank of Oromia' },
  { id: 9, name: 'Lion International Bank' },
  { id: 10, name: 'Zemen Bank' },
  { id: 11, name: 'TelBirr' }
];

const ReceiptScanner = ({ setVisibleOfPage }) => {
  const [imageUri, setImageUri] = useState(null);
  const [transactionId, setTransactionId] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [selectedBank, setSelectedBank] = useState(null);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const handleBankSelect = (bank) => {
    setAccountNumber("");
    setTransactionId("");
    setAmount("");
    setDate("");
    setImageUri(null);
    setSelectedBank(bank);
    setDropdownVisible(false);
  };

  const pickImage = async () => {
    if (selectedBank==null) {
      alert("Please choose a bank.");
      return;
    }
    const imageData = await handleImagePicker(ImagePicker.launchImageLibrary);
    if (imageData?.uri) {
      setAccountNumber("");
      setTransactionId("");
      setAmount("");
      setDate("");
      setImageUri(imageData.uri);
    }
  };

  const verifyReceipt = async (transactionId, amount) => {
    try {
      const response = await axios.post("https://your-api.com/verify-receipt", {
        transactionId,
        amount,
      });

      setVerificationStatus(response.data.valid ? "✅ Receipt is valid" : "❌ Invalid receipt");
    } catch (error) {
      console.error("Verification Error: ", error);
      setVerificationStatus("Error verifying receipt.");
    }
  };

  const verifyTransactionManually = async () => {
    if (!selectedBank) {
      alert("Please choose a bank.");
      return;
    }
    setLoading(true);
    if(selectedBank.id == 1) {
      processImageForCBE(imageUri, setLoading, setTransactionId, setAmount, setDate);
    }
    if (selectedBank.id == 11) {
      processImageForTelBirr(imageUri, setLoading, setTransactionId, setAmount, setDate);
    }
    await verifyReceipt(transactionId, amount);
    setLoading(false);
    setModalVisible(true);
  };


   if(loading){
    return (
      <View>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
   }
  return (
    <ScrollView contentContainerStyle={styles.container}>

      {/* Select Bank Dropdown */}
      <BankDropDown
        selectedBank={selectedBank}
        handleBankSelect={handleBankSelect}
        dropdownVisible={dropdownVisible}
        setDropdownVisible={setDropdownVisible}
        banks={banks}
      />
       {/* Select/Update Receipt Button */}
       <TouchableOpacity onPress={pickImage} style={styles.verifyButton}>
        <Text style={styles.buttonText}>{imageUri ? '🔄 Update Receipt' : '📷 Select Receipt'}</Text>
      </TouchableOpacity>

      {/* Display Selected Image */}
      {imageUri && (
        <Image source={{ uri: imageUri }} style={styles.receiptImage} />
      )}
      {/* Input Fields for Manual Entry */}
      <TextInput
        style={styles.input}
        placeholder="Enter Transaction ID"
        placeholderTextColor="#999"
        value={transactionId}
        onChangeText={setTransactionId}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter Amount (ETB)"
        placeholderTextColor="#999"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Enter Account Number"
        placeholderTextColor="#999"
        value={accountNumber}
        onChangeText={setAccountNumber}
        keyboardType="numeric"
      />

      {/* Verify Button */}
      <TouchableOpacity
        onPress={verifyTransactionManually}
        style={[styles.verifyButton, { backgroundColor: selectedBank ? 'green' : 'gray' }]}
        disabled={!selectedBank}
      >
        <Text style={styles.verifyButtonText}>✅ Verify Transaction</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setVisibleOfPage(false)}
        style={[styles.verifyButton, { backgroundColor: 'black' }]}
      >
        <Text style={styles.verifyButtonText}>🏠 Menu Main</Text>
      </TouchableOpacity>

      {/* Full-Screen Modal for Receipt Details */}
      <Modal visible={modalVisible} animationType="slide" transparent={false}>
        <View style={styles.modalContainer}>
          {/* Close Button */}
          <TouchableOpacity
            onPress={() => setModalVisible(false)}
            style={styles.closeButton}
          >
            <Text style={styles.closeText}>✖</Text>
          </TouchableOpacity>

          <Text style={styles.modalTitle}>📄 Receipt Details</Text>

          {imageUri && (
            <Image source={{ uri: imageUri }} style={styles.receiptImage} />
          )}
          {loading && <ActivityIndicator size="large" color="blue" />}

          {/* Display extracted details */}
          {!loading && verificationStatus !== '' && (
            <View style={styles.detailsContainer}>
              <Text style={styles.detailText}>
                <Text style={styles.label}>🆔 Transaction ID:</Text>{' '}
                {transactionId}
              </Text>
              <Text style={styles.detailText}>
                <Text style={styles.label}>💰 Amount:</Text> ETB {amount}
              </Text>
              <Text style={styles.detailText}>
                <Text style={styles.label}>📅 Date:</Text> {date}
              </Text>
              <Text style={styles.status}>{verificationStatus}</Text>
            </View>
          )}
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  verifyButton: {
    width: '100%',
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  buttonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 16,
    marginBottom: 10,
    backgroundColor: '#fff',
    color: '#333',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#ddd',
    borderRadius: 20,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  receiptImage: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
    marginBottom: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  detailsContainer: {
    width: '100%',
    padding: 10,
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
    marginBottom: 20,
  },
  detailText: {
    fontSize: 16,
    marginBottom: 5,
  },
  label: {
    fontWeight: 'bold',
    color: '#333',
  },
  status: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'green',
    textAlign: 'center',
    marginTop: 10,
  },
  verifyButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ReceiptScanner;