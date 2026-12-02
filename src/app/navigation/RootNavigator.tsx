import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import {
  createNativeStackNavigator,
  type NativeStackNavigationOptions,
} from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useToast } from '../../components/Toast';
import { LoginScreen } from '../../features/auth/screens/LoginScreen';
import { RegisterScreen } from '../../features/auth/screens/RegisterScreen';
import { WelcomeScreen } from '../../features/auth/screens/WelcomeScreen';
import { restoreSession } from '../../features/auth/session';
import { setSession } from '../../features/auth/slice';
import { FavouritesScreen } from '../../features/favourites/screens/FavouritesScreen';
import { ProfileScreen } from '../../features/profile/screens/ProfileScreen';
import { DetailsScreen } from '../../features/recipes/screens/DetailsScreen';
import { HomeScreen } from '../../features/recipes/screens/HomeScreen';
import { colors } from '../../theme';
import { useAppDispatch, useAppSelector } from '../hooks';
import { TabBar } from './TabBar';
import type {
  AppTabsParamList,
  AuthStackParamList,
  DiscoverStackParamList,
  FavouritesStackParamList,
} from './types';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const DiscoverStack = createNativeStackNavigator<DiscoverStackParamList>();
const FavouritesStack = createNativeStackNavigator<FavouritesStackParamList>();
const Tabs = createBottomTabNavigator<AppTabsParamList>();

const stackOptions: NativeStackNavigationOptions = {
  headerShown: false,
  animation: 'fade_from_bottom',
  animationDuration: 475,
  statusBarStyle: 'dark',
  contentStyle: { backgroundColor: colors.bg },
};
const authStackOptions: NativeStackNavigationOptions = {
  ...stackOptions,
  animation: 'none',
};

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.bg,
    card: colors.bg,
    text: colors.ink,
    primary: colors.accent,
    border: colors.separator,
    notification: colors.accent,
  },
};

function AuthNavigator() {
  return (
    <AuthStack.Navigator
      screenOptions={authStackOptions}
      initialRouteName="Welcome"
    >
      <AuthStack.Screen name="Welcome" component={WelcomeScreen} />
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
    </AuthStack.Navigator>
  );
}

function DiscoverNavigator() {
  return (
    <DiscoverStack.Navigator
      screenOptions={stackOptions}
      initialRouteName="Home"
    >
      <DiscoverStack.Screen name="Home" component={HomeScreen} />
      <DiscoverStack.Screen name="Details" component={DetailsScreen} />
    </DiscoverStack.Navigator>
  );
}

function FavouritesNavigator() {
  return (
    <FavouritesStack.Navigator screenOptions={stackOptions}>
      <FavouritesStack.Screen
        name="SavedRecipes"
        component={FavouritesScreen}
      />
      <FavouritesStack.Screen name="Details" component={DetailsScreen} />
    </FavouritesStack.Navigator>
  );
}

function renderTabBar(props: BottomTabBarProps) {
  return <TabBar {...props} />;
}

function AppNavigator() {
  return (
    <Tabs.Navigator
      screenOptions={{ headerShown: false, sceneStyle: styles.scene }}
      initialRouteName="Discover"
      tabBar={renderTabBar}
    >
      <Tabs.Screen name="Discover" component={DiscoverNavigator} />
      <Tabs.Screen name="Favourites" component={FavouritesNavigator} />
      <Tabs.Screen name="Profile" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}

export function RootNavigator() {
  const user = useAppSelector(state => state.auth.user);
  const dispatch = useAppDispatch();
  const toast = useToast();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    restoreSession()
      .then(session => {
        if (active && session) {
          dispatch(setSession(session));
        }
      })
      .catch(() => {
        if (active) {
          toast('Could not restore your session. Please sign in again.');
        }
      })
      .finally(() => {
        if (active) {
          setReady(true);
        }
      });

    return () => {
      active = false;
    };
  }, [dispatch, toast]);

  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          accessibilityLabel="Opening Suvai"
          color={colors.accent}
        />
      </View>
    );
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      {user ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  scene: { backgroundColor: colors.bg },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
  },
});
