import React from 'react';
import { View, Text, Button, Image, ScrollView, StyleSheet } from 'react-native';

const ConfirmationScreen = ({ navigation, route }) => {
  const { student_id, full_name, course, year_level, date_registered } = route.params;

  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={styles.welcome}>Confirmation</Text>
        
        <Text>Student ID: {student_id}</Text>
        <Text>Full Name: {full_name}</Text>
        <Text>Course: {course}</Text>
        <Text>Year Level: {year_level}</Text>
        <Text>Date Registered: {date_registered}</Text>
        <Button title="Go Back to Home" onPress={() => navigation.navigate('FormScreen')} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 20 },
  welcome: { fontSize: 20, marginBottom: 20 },
  logo: { width: 300, height: 100, marginBottom: 20 }
});

export default ConfirmationScreen;