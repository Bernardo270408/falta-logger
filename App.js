import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import ErrorOverlay from './components/ui/ErrorOverlay';
import LoadingOverlay from './components/ui/LoadingOverlay';
import { AppProvider, useApp } from './context/AppContext';
import CalendarioScreen from './screens/CalendarioScreen';
import HomeScreen from './screens/HomeScreen';
import MateriasScreen from './screens/MateriasScreen';
import SemanaScreen from './screens/SemanaScreen';
import { CORES } from './util/theme';

const Tabs = createBottomTabNavigator();

function NavegacaoPrincipal() {
  const { isLoading, error, carregarDados } = useApp();

  if (isLoading) {
    return <LoadingOverlay mensagem="Carregando dados do Firebase..." />;
  }

  if (error) {
    return <ErrorOverlay mensagem={error} aoTentarNovamente={carregarDados} />;
  }

  return (
    <NavigationContainer>
      <Tabs.Navigator
        screenOptions={{
          tabBarActiveTintColor: CORES.primaria,
          tabBarInactiveTintColor: CORES.textoSecundario,
          headerStyle: { backgroundColor: CORES.primaria },
          headerTintColor: CORES.textoInverso,
        }}
      >
        <Tabs.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="Calendario"
          component={CalendarioScreen}
          options={{
            title: 'Calendário',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="calendar-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="Semana"
          component={SemanaScreen}
          options={{
            title: 'Semana',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="grid-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="Materias"
          component={MateriasScreen}
          options={{
            title: 'Matérias',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="book-outline" size={size} color={color} />
            ),
          }}
        />
      </Tabs.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AppProvider>
      <StatusBar style="light" />
      <NavegacaoPrincipal />
    </AppProvider>
  );
}
