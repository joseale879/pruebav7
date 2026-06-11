import React, { useState } from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ConfigScreen from '../screens/ConfigScreen';
import DetailScreen from '../screens/DetailScreen';
import ScrollScreen from '../screens/ScrollScreen';
import { colors } from '../constants/colors';
import { routes } from '../constants/routes';
import HeaderButton from '../components/navigation/HeaderButton';
import DrawerPanel from '../components/navigation/DrawerPanel';
import { stackHeaderStyle, stackHeaderTitleStyle, tabBarLabelStyle, tabBarStyle } from './navigationStyles';

const Stack = createStackNavigator();
const RootStack = createStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack({ onOpenDrawer }) {
  return (
    <Stack.Navigator
      screenOptions={({ navigation: stackNavigation, route }) => ({
        title: route.name === routes.detail ? 'Detalle' : 'Home Page',
        headerStyle: stackHeaderStyle,
        headerTintColor: colors.dark,
        headerTitleAlign: 'center',
        headerTitleStyle: stackHeaderTitleStyle,
        headerLeft: () =>
          stackNavigation.canGoBack() ? (
            <HeaderButton icon="arrow-back" label="Volver" onPress={() => stackNavigation.goBack()} />
          ) : (
            <HeaderButton icon="menu" label="Abrir menu" onPress={onOpenDrawer} />
          ),
      })}
    >
      <Stack.Screen name={routes.home} component={HomeScreen} options={{ title: 'Home Page' }} />
      <Stack.Screen name={routes.detail} component={DetailScreen} options={{ title: 'Detalle' }} />
    </Stack.Navigator>
  );
}

function ProfileStack({ onOpenDrawer }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: stackHeaderStyle,
        headerTintColor: colors.dark,
        headerTitleAlign: 'center',
        headerTitleStyle: stackHeaderTitleStyle,
        headerLeft: () => <HeaderButton icon="menu" label="Abrir menu" onPress={onOpenDrawer} />,
      }}
    >
      <Stack.Screen name={routes.profileHome} component={ProfileScreen} options={{ title: 'Lenguaje' }} />
    </Stack.Navigator>
  );
}

function ConfigStack({ onOpenDrawer, tabNavigation }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: stackHeaderStyle,
        headerTintColor: colors.dark,
        headerTitleAlign: 'center',
        headerTitleStyle: stackHeaderTitleStyle,
        headerLeft: () => <HeaderButton icon="menu" label="Abrir menu" onPress={onOpenDrawer} />,
        headerRight: () => (
          <HeaderButton
            icon="arrow-back"
            label="Volver a inicio"
            align="right"
            onPress={() => tabNavigation?.navigate?.(routes.inicioTab)}
          />
        ),
      }}
    >
      <Stack.Screen name={routes.configHome} component={ConfigScreen} options={{ title: 'Calculadora' }} />
    </Stack.Navigator>
  );
}

function ScrollStack({ onOpenDrawer }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: stackHeaderStyle,
        headerTintColor: colors.dark,
        headerTitleAlign: 'center',
        headerTitleStyle: stackHeaderTitleStyle,
        headerLeft: () => <HeaderButton icon="menu" label="Abrir menu" onPress={onOpenDrawer} />,
      }}
    >
      <Stack.Screen name={routes.scrollHome} component={ScrollScreen} options={{ title: 'Scroll Loading' }} />
    </Stack.Navigator>
  );
}

function MainTabs({ onOpenDrawer }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primaryDark,
        tabBarInactiveTintColor: '#94a3b8',
        tabBarStyle,
        tabBarLabelStyle,
        tabBarIcon: ({ color, size }) => {
          const icons = {
            [routes.inicioTab]: 'home-outline',
            [routes.perfilTab]: 'person-outline',
            [routes.configuracionTab]: 'calculator-outline',
            [routes.scrollTab]: 'list-outline',
          };

          return <Ionicons name={icons[route.name] || 'ellipse-outline'} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name={routes.inicioTab} options={{ title: 'Inicio' }}>
        {() => <HomeStack onOpenDrawer={onOpenDrawer} />}
      </Tab.Screen>
      <Tab.Screen name={routes.perfilTab} options={{ title: 'Lenguaje' }}>
        {() => <ProfileStack onOpenDrawer={onOpenDrawer} />}
      </Tab.Screen>
      <Tab.Screen name={routes.configuracionTab} options={{ title: 'Calculadora' }}>
        {(props) => <ConfigStack onOpenDrawer={onOpenDrawer} tabNavigation={props.navigation} />}
      </Tab.Screen>
      <Tab.Screen name={routes.scrollTab} options={{ title: 'Scroll' }}>
        {() => <ScrollStack onOpenDrawer={onOpenDrawer} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function AppNavigator({ navigationRef }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const openDrawer = () => setDrawerOpen(true);
  const closeDrawer = () => setDrawerOpen(false);

  const navigateFromDrawer = (screen) => {
    closeDrawer();

    if (navigationRef?.isReady?.()) {
      navigationRef.navigate(routes.mainTabs, { screen });
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.soft }}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        <RootStack.Screen name={routes.mainTabs}>
          {() => <MainTabs onOpenDrawer={openDrawer} />}
        </RootStack.Screen>
      </RootStack.Navigator>
      <DrawerPanel visible={drawerOpen} onClose={closeDrawer} onNavigate={navigateFromDrawer} />
    </View>
  );
}
