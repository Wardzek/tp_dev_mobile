import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, Text, View } from 'react-native';

import { useAuth } from '../contexts/AuthContext';
import { useThemeMode } from '../contexts/ThemeContext';
import { AuthScreen } from '../screens/AuthScreen';
import { HabitDetailScreen } from '../screens/HabitDetailScreen';
import { HabitFormScreen } from '../screens/HabitFormScreen';
import { HabitsListScreen } from '../screens/HabitsListScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { HabitsStackParamList } from '../types/navigation';

type RootTabParamList = {
  HabitsTab: undefined;
  SettingsTab: undefined;
};

const AuthStack = createNativeStackNavigator();
const HabitsStack = createNativeStackNavigator<HabitsStackParamList>();
const RootTab = createBottomTabNavigator<RootTabParamList>();

function HabitsStackNavigator() {
  return (
    <HabitsStack.Navigator>
      <HabitsStack.Screen name="HabitsList" component={HabitsListScreen} options={{ title: 'Liste' }} />
      <HabitsStack.Screen name="HabitDetail" component={HabitDetailScreen} options={{ title: 'Detail' }} />
      <HabitsStack.Screen
        name="HabitForm"
        component={HabitFormScreen}
        options={({ route }) => ({
          title: route.params.mode === 'create' ? 'Ajouter' : 'Modifier',
        })}
      />
    </HabitsStack.Navigator>
  );
}

function AppTabs() {
  return (
    <RootTab.Navigator screenOptions={{ headerShown: false }}>
      <RootTab.Screen
        name="HabitsTab"
        component={HabitsStackNavigator}
        options={{
          title: 'Habitudes',
          tabBarIcon: () => <Text>🏁</Text>,
        }}
      />
      <RootTab.Screen
        name="SettingsTab"
        component={SettingsScreen}
        options={{
          title: 'Parametres',
          tabBarIcon: () => <Text>⚙️</Text>,
        }}
      />
    </RootTab.Navigator>
  );
}

export function AppNavigator() {
  const { session, loading } = useAuth();
  const { isDark } = useThemeMode();

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: isDark ? '#020617' : '#F8FAFC',
        }}
      >
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <NavigationContainer theme={isDark ? DarkTheme : DefaultTheme}>
      {session ? (
        <AppTabs />
      ) : (
        <AuthStack.Navigator>
          <AuthStack.Screen name="Auth" component={AuthScreen} options={{ headerShown: false }} />
        </AuthStack.Navigator>
      )}
    </NavigationContainer>
  );
}
