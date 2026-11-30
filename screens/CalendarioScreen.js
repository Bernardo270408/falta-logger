import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import CalendarioGrade from '../components/calendario/CalendarioGrade';
import CalendarioLegenda from '../components/calendario/CalendarioLegenda';
import CalendarioNavegacao from '../components/calendario/CalendarioNavegacao';
import FaltasModal from '../components/faltas/FaltasModal';
import { styles } from '../components/calendario/CalendarioScreen.styles';
import { useApp } from '../context/AppContext';
import { useCalendarioMes } from '../hooks/useCalendarioMes';
import { CORES } from '../util/theme';

export default function CalendarioScreen() {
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
        <Pressable onPress={carregarDados} style={styles.botaoRecarregar}>
          <Text style={styles.botaoRecarregarTexto}>Tentar novamente</Text>
        </Pressable>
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