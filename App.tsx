// import React from "react";
// import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import { GlobalStyles } from "./constants/styles";
// import AllExpenses from "./screens/AllExpenses";
// import ManageExpense from "./screens/ManageExpense";
// import RecentExpenses from "./screens/RecentExpenses";
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import IconButton from "./UI/IconButton";
// import ExpensesContextProvider from "./store/expenses-context";
// import { StatusBar } from "react-native";

// const Stack = createNativeStackNavigator();
// const BottomTabs = createBottomTabNavigator();

// function ExpensesOverview({ navigation }) {
//   return (
//     <BottomTabs.Navigator
//       screenOptions={{
//         headerStyle: { backgroundColor: GlobalStyles.colors.primary500 },
//         headerTintColor: 'white',
//         tabBarStyle: { backgroundColor: GlobalStyles.colors.primary500 },
//         tabBarActiveTintColor: GlobalStyles.colors.accent500,
//         headerRight: () => (
//           <IconButton
//             icon="add"
//             size={24}
//             color="white" // You can directly pass a color if desired
//             onPress={() => navigation.navigate('ManageExpense')}
//           />
//         ),
//       }}
//     >
//       <BottomTabs.Screen
//         name="RecentExpenses"
//         component={RecentExpenses}
//         options={{
//           title: 'Recent Expenses',
//           tabBarLabel: 'Recent',
//           tabBarIcon: ({ color, size }) => (
//             <Ionicons name="hourglass" size={size} color={color} />
//           ),
//         }}
//       />
//       <BottomTabs.Screen
//         name="AllExpenses"
//         component={AllExpenses}
//         options={{
//           title: 'All Expenses',
//           tabBarLabel: 'All Expenses',
//           tabBarIcon: ({ color, size }) => (
//             <Ionicons name="calendar" size={size} color={color} />
//           ),
//         }}
//       />
//     </BottomTabs.Navigator>
//   );
// }

// function App() {
//   return (
//     <>
//       <StatusBar style="light" />
//       <ExpensesContextProvider>
//         <NavigationContainer>
//           <Stack.Navigator
//             screenOptions={{
//               headerStyle: { backgroundColor: GlobalStyles.colors.primary500 },
//               headerTintColor: 'white',
//             }}
//           >
//             <Stack.Screen
//               name="ExpensesOverview"
//               component={ExpensesOverview}
//               options={{ headerShown: false }}
//             />
//             <Stack.Screen
//               name="ManageExpense"
//               component={ManageExpense}
//               options={{
//                 presentation: 'modal',
//               }}
//             />
//           </Stack.Navigator>
//         </NavigationContainer>
//       </ExpensesContextProvider>
//     </>
//   );
// }

// export default App;


import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';

import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import WelcomeScreen from './screens/WelcomeScreen';
import { GlobalStyles } from './constants/styles';
import AuthContextProvider, { AuthContext } from './store/auth-context';
import { useContext } from 'react';

const Stack = createNativeStackNavigator();

function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: GlobalStyles.colors.primary500 },
        headerTintColor: 'white',
        contentStyle: { backgroundColor: GlobalStyles.colors.primary100 },
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
}

function AuthenticatedStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: GlobalStyles.colors.primary500 },
        headerTintColor: 'white',
        contentStyle: { backgroundColor: GlobalStyles.colors.primary100 },
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
    </Stack.Navigator>
  );
}

function Navigation() {
  const authCtx = useContext(AuthContext);
  console.log("Navigation Rendered: ", authCtx);

  return (
    <NavigationContainer>
      {authCtx.isAuthenticated ? <AuthenticatedStack /> : <AuthStack />}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <AuthContextProvider>
        <Navigation />
      </AuthContextProvider>
    </>
  );
}
