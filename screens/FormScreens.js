import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

const FormScreen = ({ navigation }) => {
  const [student_id, setStudentid] = useState('');
  const [full_name, setFullname] = useState('');
  const [course, setCourse] = useState('');
  const [year_level, setYear_level] = useState('');
  const [date_registered, setDate_registered] = useState('');

  const handleRegister = () => {
    navigation.navigate('Confirmation', {
      student_id,
      full_name,
      course,
      year_level,
      date_registered,
    });
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Student ID" value={student_id} onChangeText={setStudentid} style={styles.input} />
      <TextInput placeholder="Full name" value={full_name} onChangeText={setFullname} style={styles.input} />
      <TextInput placeholder="Course" value={course} onChangeText={setCourse} style={styles.input} />
      <TextInput placeholder="Year Level" value={year_level} onChangeText={setYear_level} style={styles.input} />
      <TextInput placeholder="Date registered" value={date_registered} onChangeText={setDate_registered} style={styles.input} />
      <Button title="Register" onPress={handleRegister} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  input: { height: 40, borderColor: 'gray', borderWidth: 1, marginBottom: 10, paddingHorizontal: 10 }
});

export default FormScreen;