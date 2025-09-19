import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  StyleSheet
} from 'react-native';

  const BankDropDown = ({ selectedBank, dropdownVisible,setDropdownVisible, banks, handleBankSelect }) => {
            return(
                <>                {/* Custom Dropdown for Banks */}
                <TouchableOpacity
                    style={styles.dropdownButton}
                    onPress={() => setDropdownVisible(true)}
                >
                    <Text style={styles.dropdownButtonText}>
                    {selectedBank ? selectedBank.name : 'Select Bank'}
                    </Text>
                </TouchableOpacity>

                {/* Dropdown Modal */}
                <Modal
                    visible={dropdownVisible}
                    transparent={true}
                    animationType="slide"
                    onRequestClose={() => setDropdownVisible(false)}
                >
                    <View style={styles.modalOverlay}>
                    <View style={styles.dropdownModal}>
                        <ScrollView>
                        {banks.map((bank) => (
                            <TouchableOpacity
                            key={bank.id}
                            style={styles.bankItem}
                            onPress={() => handleBankSelect(bank)}
                            >
                            <Text style={styles.bankItemText}>{bank.name}</Text>
                            </TouchableOpacity>
                        ))}
                        </ScrollView>
                    </View>
                    </View>
                </Modal>
                </>
                        )

                    }

        const styles = StyleSheet.create({
            dropdownButton: {
                width: '100%',
                height: 50,
                borderWidth: 1,
                borderColor: '#ccc',
                borderRadius: 8,
                paddingHorizontal: 10,
                justifyContent: 'center',
                marginBottom: 10,
                backgroundColor: '#fff',
              },
              dropdownButtonText: {
                fontSize: 16,
                color: '#333',
              },
              modalOverlay: {
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
              },
              dropdownModal: {
                width: '80%',
                maxHeight: '50%',
                backgroundColor: '#fff',
                borderRadius: 8,
                padding: 10,
              },
              bankItem: {
                paddingVertical: 10,
                borderBottomWidth: 1,
                borderBottomColor: '#ccc',
              },
              bankItemText: {
                fontSize: 16,
                color: '#333',
              },
        })
        export default BankDropDown;