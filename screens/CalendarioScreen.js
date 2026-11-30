import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  View,
} from 'react-native';
import CalendarioGrade from '../components/calendario/CalendarioGrade';
import CalendarioLegenda from '../components/calendario/CalendarioLegenda';
import CalendarioNavegacao from '../components/calendario/CalendarioNavegacao';
import FaltasModal from '../components/faltas/FaltasModal';
import AppButton from '../components/ui/AppButton';
import { styles } from '../styles/CalendarioScreen.styles';
import { useApp } from '../context/AppContext';
import { useCalendarioMes } from '../hooks/useCalendarioMes';
import { CORES } from '../util/theme';

export default function CalendarioScreen() {
  const navigation = useNavigation();
  const { config, semana, faltas, isLoading, error, carregarDados } = useApp();
  const {
    hojeISO,
    mesVisivel,
    semanas,
    estaNoMesAtual,
    irParaMesAnterior,
    irParaProximoMes,
    irParaHoje,
  } = useCalendarioMes();

  const [dataSelecionada, setDataSelecionada] = useState(null);
  const semAulasSemana = Object.values(semana || {}).every(
    (slots) => !Array.isArray(slots) || slots.length === 0
  );

  if (isLoading && !config?.dataInstalacao) {
    return (
      <View style={styles.centralizado}>
        <ActivityIndicator size="large" color={CORES.primaria} />
        <Text style={styles.estadoTexto}>Carregando calendário...</Text>
      </View>
    );
  }

  if (error && !config?.dataInstalacao) {
    return (
      <View style={styles.centralizado}>
        <Ionicons name="cloud-offline-outline" size={40} color={CORES.critico} />
        <Text style={styles.erroTitulo}>Erro ao carregar dados</Text>
        <Text style={styles.estadoTexto}>{error}</Text>
        <AppButton
          title="Tentar novamente"
          iconName="refresh-outline"
          onPress={carregarDados}
          style={styles.botaoRecarregar}
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
      showsVerticalScrollIndicator={false}
    >
      <CalendarioNavegacao
        mesVisivel={mesVisivel}
        estaNoMesAtual={estaNoMesAtual}
        onAnterior={irParaMesAnterior}
        onProximo={irParaProximoMes}
        onIrParaHoje={irParaHoje}
      />

      {semAulasSemana ? (
        <View style={styles.estadoGrade}>
          <Text style={styles.estadoGradeTitulo}>Sua grade ainda está vazia</Text>
          <Text style={styles.estadoGradeTexto}>
            Adicione suas aulas semanais para habilitar o registro de faltas no calendário.
          </Text>
          <AppButton
            title="Configurar grade semanal"
            iconName="grid-outline"
            variant="secondary"
            onPress={() => navigation.navigate('Semana')}
          />
        </View>
      ) : null}

      <CalendarioGrade
        semanas={semanas}
        hojeISO={hojeISO}
        config={config}
        semana={semana}
        faltas={faltas}
        onSelecionarData={setDataSelecionada}
      />

      <CalendarioLegenda dataInstalacao={config?.dataInstalacao} />

      <FaltasModal
        visivel={Boolean(dataSelecionada)}
        data={dataSelecionada}
        onFechar={() => setDataSelecionada(null)}
      />
    </ScrollView>
  );
}