import 'react-native-gesture-handler';
import React from 'react';
import { Button, Text, TextInput, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import MParticle from 'react-native-mparticle'

const Stack = createStackNavigator();

const LoginScreen = ({ navigation }) => {
    MParticle.logEvent('login_screen', MParticle.EventType.Other, { 'screen_id': '0' })
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry style={styles.input} />
          <Button title="Login" onPress={() => {
              MParticle.Identity.getCurrentUser((currentUser) => {
                  console.debug(currentUser.userID);
              });
              var request = new MParticle.IdentityRequest();
              request.email = 'truc.nguyen@akadigital.vn';

              MParticle.Identity.identify(request, (error, userId) => {
                  if (error) {
                      console.debug(error); //error is an MParticleError
                  } else {
                      console.debug(userId);
                  }
              });
              
              var request = new MParticle.IdentityRequest();
              request.other = '083099008066_IDC';

              MParticle.Identity.login(request, (error, userId) => {
                  if (error) {
                      console.debug(error); //error is an MParticleError
                  } else {
                      console.debug(userId);
                  }
              });
              
              //MParticle.setUserAttribute(MParticle.UserAttributeType.FirstName, 'Truc Nguyen')
              navigation.replace('Home')
          }} />
      <Button
        title="Go to Signup"
          onPress={() => {
              navigation.navigate('Signup')
          }}
      />
    </View>
  );
};

const SignupScreen = ({ navigation }) => {
    MParticle.logEvent('signup_screen', MParticle.EventType.Other, { 'screen_id': '1' })
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Signup</Text>
      <TextInput placeholder="Name" style={styles.input} />
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry style={styles.input} />
      <Button title="Signup" onPress={() => navigation.replace('Home')} />
      <Button
        title="Go to Login"
        onPress={() => navigation.navigate('Login')}
      />
    </View>
  );
};

const HomeScreen = ({ navigation }) => {
    MParticle.logEvent('home_screen', MParticle.EventType.Other, { 'screen_id': '2' })
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>
      <Button title="Logout" onPress={() => navigation.replace('Login')} />
    </View>
  );
};

const App = () => {
  return (
          <NavigationContainer
            linking={{
              prefixes: ['aka://'],
              config: {
                screens: {
                  Home: 'banking/home',      // aka://banking/home
                  Login: 'banking/login',    // aka://banking/login
                  Signup: 'banking/signup',  // aka://banking/signup
                },
              },
            }}
          >
            <Stack.Navigator initialRouteName="Login">
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="Signup" component={SignupScreen} />
              <Stack.Screen name="Home" component={HomeScreen} />
            </Stack.Navigator>
          </NavigationContainer>

  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
});

export default App;
