import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';

// Screens
import SignupScreen from '../screens/SignupScreen';
import UploadScreen from '../screens/UploadScreen';
import OrdersScreen from '../screens/OrdersScreen';
import { ChatsScreen, ChatDetailScreen } from '../screens/ChatsScreen';
import { SearchScreen, ProductDetailScreen, OrderConfirmationScreen } from '../screens/SearchScreen';
import CustomerOrdersScreen from '../screens/CustomerOrdersScreen';
import { CustomerChatsScreen, CustomerChatDetailScreen } from '../screens/CustomerChatsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Seller Bottom Tabs
const SellerTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarActiveTintColor: '#f5f5f5ff',
        tabBarInactiveTintColor: '#999',
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="Upload" 
        component={UploadScreen}
        options={{
          tabBarLabel: 'Upload',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>📷</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="Orders" 
        component={OrdersScreen}
        options={{
          tabBarLabel: 'Orders',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>📦</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="Chats" 
        component={ChatsScreen}
        options={{
          tabBarLabel: 'Chats',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>💬</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Customer Bottom Tabs
const CustomerTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#999',
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="Search" 
        component={SearchScreen}
        options={{
          tabBarLabel: 'Search',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>🔍</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="CustomerOrders" 
        component={CustomerOrdersScreen}
        options={{
          tabBarLabel: 'Orders',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>📋</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="CustomerChats" 
        component={CustomerChatsScreen}
        options={{
          tabBarLabel: 'Chats',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>💬</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Main Stack Navigator
const MainStack = () => (
  <Stack.Navigator
    initialRouteName="Signup"
    screenOptions={{
      headerTintColor: 'black',
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    }}
  >
    <Stack.Screen 
      name="Signup" 
      component={SignupScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen 
      name="SellerTabs" 
      component={SellerTabs}
      options={{ headerShown: false }}
    />
    <Stack.Screen 
      name="CustomerTabs" 
      component={CustomerTabs}
      options={{ headerShown: false }}
    />
    <Stack.Screen 
      name="ProductDetail" 
      component={ProductDetailScreen}
      options={{ title: 'Product Details' }}
    />
    <Stack.Screen 
      name="OrderConfirmation" 
      component={OrderConfirmationScreen}
      options={{ title: 'Order Placed' }}
    />
    <Stack.Screen 
      name="ChatDetail" 
      component={ChatDetailScreen}
      options={{ title: 'Chat' }}
    />
    <Stack.Screen 
      name="CustomerChatDetail" 
      component={CustomerChatDetailScreen}
      options={{ title: 'Chat' }}
    />
  </Stack.Navigator>
);

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="Home">
        <Drawer.Screen name="Home" component={MainStack} options={{ title: 'Home' }} />
        <Drawer.Screen name="Seller" component={SellerTabs} options={{ title: 'Seller Dashboard' }} />
        <Drawer.Screen name="Customer" component={CustomerTabs} options={{ title: 'Customer Dashboard' }} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;