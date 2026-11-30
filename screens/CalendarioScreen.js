import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import FaltasModal from '../components/faltas/FaltasModal';
import { statusDiaCalendario, useApp } from '../context/AppContext';
import {
  NOMES_DIAS_SEMANA,
  NOMES_MESES,
  formatarDataBR,
  formatarDataISO,
  obterDataLocalHoje,
  obterDiasNoMes,
  obterPrimeiroDiaSemanaMes,
} from '../util/date';
import { CORES } from '../util/theme';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function montarSemanasDoMes(ano, mesIndex) {
  const primeiroDiaSemana = obterPrimeiroDiaSemanaMes(ano, mesIndex);
  const totalDias = obterDiasNoMes(ano, mesIndex);

  const celulas = [];
  for (let i = 0; i < primeiroDiaSemana; i += 1) {
    celulas.push(null);
  }
  for (let dia = 1; dia <= totalDias; dia += 1) {
    celulas.push({
      dia,
      dataISO: formatarDataISO(ano, mesIndex, dia),
    });
  }
  while (celulas.length % 7 !== 0) {
    celulas.push(null);
  }

  const semanas = [];
  for (let i = 0; i < celulas.length; i += 7) {
    semanas.push(celulas.slice(i, i + 7));
  }
  return semanas;
}

const ESTILOS_STATUS = {
  bloqueado: {
    fundo: CORES.bloqueado,
    texto: CORES.textoInverso,
    opacidade: 0.85,
  },
  sem_aula: {
    fundo: CORES.fundo,
    texto: CORES.textoSecundario,
    opacidade: 0.7,
  },
  neutro: {
    fundo: CORES.neutro,
    texto: CORES.texto,
    opacidade: 1,
  },
  alerta: {
    fundo: CORES.alerta,
    texto: CORES.textoInverso,
    opacidade: 1,
  },
  critico: {
    fundo: CORES.critico,
    texto: CORES.textoInverso,
    opacidade: 1,
  },
};

// ─── Tela ─────────────────────────────────────────────────────────────────────

export default function CalendarioScreen() {
  const { config, semana, faltas, isLoading, error, carregarDados } = useApp();

  const hojeISO = obterDataLocalHoje();
  const [anoAtual, mesAtualIndex] = hojeISO.split('-').map((v, i) =>
    i === 1 ? Number(v) - 1 : Number(v)
  );

  const [mesVisivel, setMesVisivel] = useState({
    ano: anoAtual,
    mes: mesAtualIndex,
  });
  const [dataSelecionada, setDataSelecionada] = useState(null);

  const semanas = useMemo(
    () => montarSemanasDoMes(mesVisivel.ano, mesVisivel.mes),
    [mesVisivel.ano, mesVisivel.mes]
  );

  function irParaMesAnterior() {
    setMesVisivel((prev) => {
      if (prev.mes === 0) return { ano: prev.ano - 1, mes: 11 };
      return { ano: prev.ano, mes: prev.mes - 1 };
    });
  }

  function irParaProximoMes() {
    setMesVisivel((prev) => {
      if (prev.mes === 11) return { ano: prev.ano + 1, mes: 0 };
      return { ano: prev.ano, mes: prev.mes + 1 };
    });
  }

  function irParaHoje() {
    setMesVisivel({ ano: anoAtual, mes: mesAtualIndex });
  }

  const estaNoMesAtual =
    mesVisivel.ano === anoAtual && mesVisivel.mes === mesAtualIndex;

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
      {/* Navegação mensal */}
      <View style={styles.navegacaoMes}>
        <Pressable
          onPress={irParaMesAnterior}
          hitSlop={8}
          style={styles.botaoMes}
        >
          <Ionicons name="chevron-back" size={22} color={CORES.texto} />
        </Pressable>

        <View style={styles.tituloMesGrupo}>
          <Text style={styles.tituloMes}>
            {NOMES_MESES[mesVisivel.mes]} {mesVisivel.ano}
          </Text>
          {!estaNoMesAtual && (
            <Pressable onPress={irParaHoje} style={styles.chipHoje}>
              <Text style={styles.chipHojeTexto}>Ir para hoje</Text>
            </Pressable>
          )}
        </View>

        <Pressable
          onPress={irParaProximoMes}
          hitSlop={8}
          style={styles.botaoMes}
        >
          <Ionicons name="chevron-forward" size={22} color={CORES.texto} />
        </Pressable>
      </View>

      {/* Card da grade mensal */}
      <View style={styles.gradeCard}>
        {/* Cabeçalho Dom..Sáb */}
        <View style={styles.linhaSemana}>
          {NOMES_DIAS_SEMANA.map((nome) => (
            <View key={nome} style={styles.cabecalhoDia}>
              <Text style={styles.cabecalhoDiaTexto}>{nome}</Text>
            </View>
          ))}
        </View>

        {/* Semanas do mês */}
        {semanas.map((linha, idxLinha) => (
          <View key={idxLinha} style={styles.linhaSemana}>
            {linha.map((celula, idxCol) => {
              if (!celula) {
                return <View key={`vazio-${idxCol}`} style={styles.celulaVazia} />;
              }

              const { dia, dataISO } = celula;
              const status = statusDiaCalendario(
                dataISO,
                config,
                semana,
                faltas
              );
              const ehHoje = dataISO === hojeISO;
              const tocavel =
                status !== 'bloqueado' && status !== 'sem_aula';
              const estiloStatus = ESTILOS_STATUS[status];

              return (
                <View key={dataISO} style={styles.celulaWrapper}>
                  <Pressable
                    onPress={() => {
                      if (tocavel) setDataSelecionada(dataISO);
                    }}
                    disabled={!tocavel}
                    style={[
                      styles.diaBotao,
                      {
                        backgroundColor: estiloStatus.fundo,
                        opacity: estiloStatus.opacidade,
                      },
                      ehHoje && styles.diaHojeBorda,
                    ]}
                  >
                    <Text
                      style={[
                        styles.diaNumero,
                        { color: estiloStatus.texto },
                        ehHoje && styles.diaHojeNumero,
                      ]}
                    >
                      {dia}
                    </Text>
                    {ehHoje && <View style={styles.pontoHoje} />}
                  </Pressable>
                </View>
              );
            })}
          </View>
        ))}
      </View>

      {/* Legenda de cores */}
      <View style={styles.legendaCard}>
        <Text style={styles.legendaTitulo}>Legenda</Text>
        <View style={styles.legendaLista}>
          <ItemLegenda cor={CORES.neutro} label="Sem falta" />
          <ItemLegenda cor={CORES.alerta} label="Falta parcial" />
          <ItemLegenda cor={CORES.critico} label="Falta completa" />
          <ItemLegenda cor={CORES.bloqueado} label="Anterior ao app" />
          <View style={styles.legendaItem}>
            <View style={[styles.legendaAmostra, styles.legendaHojeAmostra]} />
            <Text style={styles.legendaTexto}>Hoje</Text>
          </View>
        </View>

        {config?.dataInstalacao && (
          <Text style={styles.infoInstalacao}>
            Início do controle: {formatarDataBR(config.dataInstalacao)}. Toque em
            qualquer dia ativo com aulas para registrar ou editar faltas.
          </Text>
        )}
      </View>

      {/* Modal compartilhado "Faltando dia X" */}
      <FaltasModal
        visivel={Boolean(dataSelecionada)}
        data={dataSelecionada}
        onFechar={() => setDataSelecionada(null)}
      />
    </ScrollView>
  );
}

function ItemLegenda({ cor, label }) {
  return (
    <View style={styles.legendaItem}>
      <View style={[styles.legendaAmostra, { backgroundColor: cor }]} />
      <Text style={styles.legendaTexto}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },
  conteudo: {
    padding: 16,
    paddingBottom: 32,
  },
  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: CORES.fundo,
  },
  estadoTexto: {
    fontSize: 14,
    color: CORES.textoSecundario,
    textAlign: 'center',
    marginTop: 8,
  },
  erroTitulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: CORES.texto,
    marginTop: 12,
  },
  botaoRecarregar: {
    marginTop: 16,
    backgroundColor: CORES.primaria,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
  },
  botaoRecarregarTexto: {
    color: CORES.textoInverso,
    fontWeight: '600',
  },
  navegacaoMes: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: CORES.superficie,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CORES.borda,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  botaoMes: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: CORES.fundo,
  },
  tituloMesGrupo: {
    alignItems: 'center',
    gap: 4,
  },
  tituloMes: {
    fontSize: 17,
    fontWeight: 'bold',
    color: CORES.texto,
  },
  chipHoje: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    backgroundColor: CORES.fundo,
    borderWidth: 1,
    borderColor: CORES.primaria,
  },
  chipHojeTexto: {
    fontSize: 11,
    fontWeight: '600',
    color: CORES.primaria,
  },
  gradeCard: {
    backgroundColor: CORES.superficie,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CORES.borda,
    padding: 10,
    marginBottom: 12,
  },
  linhaSemana: {
    flexDirection: 'row',
  },
  cabecalhoDia: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
  },
  cabecalhoDiaTexto: {
    fontSize: 12,
    fontWeight: '700',
    color: CORES.textoSecundario,
  },
  celulaVazia: {
    flex: 1,
    aspectRatio: 1,
    padding: 3,
  },
  celulaWrapper: {
    flex: 1,
    aspectRatio: 1,
    padding: 3,
  },
  diaBotao: {
    flex: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diaHojeBorda: {
    borderWidth: 2,
    borderColor: CORES.primaria,
  },
  diaNumero: {
    fontSize: 14,
    fontWeight: '600',
  },
  diaHojeNumero: {
    fontWeight: '800',
  },
  pontoHoje: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: CORES.primaria,
    marginTop: 2,
  },
  legendaCard: {
    backgroundColor: CORES.superficie,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CORES.borda,
    padding: 14,
  },
  legendaTitulo: {
    fontSize: 14,
    fontWeight: '700',
    color: CORES.texto,
    marginBottom: 10,
  },
  legendaLista: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  legendaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendaAmostra: {
    width: 14,
    height: 14,
    borderRadius: 4,
  },
  legendaHojeAmostra: {
    backgroundColor: CORES.superficie,
    borderWidth: 2,
    borderColor: CORES.primaria,
  },
  legendaTexto: {
    fontSize: 12,
    color: CORES.texto,
  },
  infoInstalacao: {
    fontSize: 12,
    color: CORES.textoSecundario,
    marginTop: 12,
    lineHeight: 17,
  },
});
