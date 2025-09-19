import React from 'react';
import { View, StyleSheet, StatusBar, SafeAreaView, Modal } from 'react-native';
import { Appbar, Button, Card, Title, Paragraph } from 'react-native-paper';
import ReceiptScanner from './ReceiptScanner';

const WelcomeScreen = () => {
  const [showModal, setShowModal] = React.useState(false);
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Appbar.Header style={styles.header}>
        <Appbar.Content title="Welcome to Receipt Checking App" titleStyle={styles.title} />
      </Appbar.Header>
      <Modal visible={showModal} onDismiss={() => {}}>
        <ReceiptScanner setVisibleOfPage={setShowModal}/>
        </Modal>
      <View style={styles.content}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>Effortless Receipt Management</Title>
            <Paragraph style={styles.cardText}>
              Manage your receipts seamlessly with our app. Select your bank, upload receipts, and change language preferences with ease.
            </Paragraph>
          </Card.Content>
        </Card>
        <Button mode="contained" style={styles.button} onPress={() => setShowModal(true)}>
          Check Receipt
        </Button>
        <Button mode="outlined" style={styles.button} onPress={() => console.log('Change Language Pressed')}>
          Change Language
        </Button>
        <Button mode="text" style={styles.button} onPress={() => console.log('Exit Pressed')}>
          Exit
        </Button>
      </View>
    </SafeAreaView>
  );
};

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f5f5f5',
    },
    header: {
      backgroundColor: '#6200ee',
    },
    title: {
      color: '#fff',
      fontSize: 20,
      fontWeight: 'bold',
    },
    content: {
      flex: 1,
      padding: 16,
      justifyContent: 'center',
    },
    card: {
      marginBottom: 20,
      borderRadius: 10,
      elevation: 4,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 10,
    },
    cardText: {
      fontSize: 14,
      color: '#666',
    },
    button: {
      marginVertical: 8,
      borderRadius: 5,
    },
});

export default WelcomeScreen;