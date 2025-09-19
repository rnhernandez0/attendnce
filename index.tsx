import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

const SERVER_URL = "https://bsit-4b-classmanagement-server.vercel.app/users";

export default function Index() {
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [section, setSection] = useState(''); 
  const [status, setStatus] = useState('');
  const [message, setMessage] = useState('');
  const [locallastName, setlocalLastName] = useState('');
  const [localfirstName, setlocalFirstName] = useState('');
  const [localsection, setlocalSection] = useState('');
  const [localstatus, setlocalStatus] = useState('');

  const handleAttendance = async () => {
    setMessage("submitting Attendance..");
    setlocalLastName(lastName);
    setlocalFirstName(firstName);
    setlocalSection(section);
    setlocalStatus(status);
    setlocalStatus("Present");

    setLastName('');
    setFirstName('');
    setSection('');
      try {
        const response = await fetch(SERVER_URL,{
          method:"POST",
          headers:{
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            lastName,
            firstName,
            section,
            status:"present"
          }),

        });
      } 
      catch (error) 
      {
        console.error("Attendance submission failed", error);
        setMessage("failed to submit: ${error.messsage}");
      };
    };

    const handleAbsent = async () => {
      setMessage("submitting attendance...");
      setlocalLastName(lastName);
      setlocalFirstName(firstName);
      setlocalSection(section);
      setlocalStatus("Absent");

      
      setLastName('');
      setFirstName('');
      setSection('');
    } 

  return (
    <View style ={{display:"flex", flexDirection:"row", justifyContent:"center", alignItems:"center"}}>
    <ScrollView style ={{
      backgroundColor: "white",
      maxWidth:400,
      borderRadius:10,
      padding:20,
      marginBottom: 30, 

    }}>


      <View>
      <Text style={{textAlign:"center", fontSize:20, margin:5}}>ATTENDANCE</Text>
      </View>
      

      <View style={{display:"flex", flexDirection:"row"}}>
        <Text style={styles.label}>Last name :</Text>
        <TextInput
          style={styles.textInput_layout}
          value={lastName}
          onChangeText={setLastName}
          placeholder="Enter last name"
        />
      </View>

      <View style={{display:"flex", flexDirection:"row"}}>
        <Text style={styles.label}>First name :</Text>
        <TextInput
          style={styles.textInput_layout}
          value={firstName}
          onChangeText={setFirstName}
          placeholder="Enter first name"
        />
      </View>

      <View style={{display:"flex", flexDirection:"row"}}>
        <Text style={styles.label}>Section :</Text>
        <TextInput
          style={styles.textInput_layout}
          value={section}
          onChangeText={setSection}
          placeholder="Enter section"
        />
      </View>
      <Text>
        {`Lastname: ${locallastName} | Firstname:${localfirstName} | Section: ${localsection} | Status: ${localstatus}`}
      </Text>

      <View>
        <View style={{flexDirection:"column", justifyContent:"space-between", marginTop: 20}}></View>
        <TouchableOpacity
          onPress={handleAttendance}>
          <Text style={styles.present_btn}>PRESENT</Text>
        </TouchableOpacity>

        <View style={{flexDirection:"column", justifyContent:"space-between", marginTop: 20}}></View>
        <TouchableOpacity onPress={handleAbsent}>
          <Text style={styles.absent_btn}>ABSENT</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 10,
    width: 100,
  },
  textInput_layout: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    flex: 1,
  },
  present_btn: {
    backgroundColor: 'green',
    color: 'white',
    textAlign: 'center',
    paddingVertical: 10,
    borderRadius: 5,
    fontWeight: 'bold',
    fontSize: 16,
  },
  absent_btn: {
    backgroundColor: 'red',
    color: 'white',
    textAlign: 'center',
    paddingVertical: 10,
    borderRadius: 5,
    fontWeight: 'bold',
    fontSize: 16,
  }
});