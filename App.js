import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import GerenciarFaltaScreen from './screens/GerenciarFaltaScreen';
import ListaFaltasScreen from './screens/ListaFaltasScreen';
import ResumoScreen from './screens/ResumoScreen';
import { FaltasProvider } from './store/FaltasContext';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

function AbasPrincipais() {
  return (
    <Tabs.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#1f6feb',
        headerStyle: { backgroundColor: '#1f6feb' },
        headerTintColor: '#ffffff',
      }}
    >
      <Tabs.Screen
        name="Resumo"
        component={ResumoScreen}
        options={{
          title: 'Resumo',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="pie-chart-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Faltas"
        component={ListaFaltasScreen}
        options={{
          title: 'Faltas',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs.Navigator>
  );
}

export default function App() {
  return (
    <FaltasProvider>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#1f6feb' },
            headerTintColor: '#ffffff',
          }}
        >
          <Stack.Screen
            name="Principal"
            component={AbasPrincipais}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="GerenciarFalta"
            component={GerenciarFaltaScreen}
            options={{ presentation: 'modal', title: 'Registrar falta' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </FaltasProvider>
  );
}

