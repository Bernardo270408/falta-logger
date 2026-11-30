import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import FaltasModal from '../components/faltas/FaltasModal';
import {
  corConsumo,
  percentualConsumo,
  totalFaltasMateria,
  useApp,
} from '../context/AppContext';
import {
  formatarDataBR,
  obterChaveDiaSemana,
  obterDataLocalHoje,
  obterNomeDiaSemana,
} from '../util/date';
import { CORES } from '../util/theme';

function corPorRazao(razao) {
  if (razao >= 0.75) return CORES.critico;
  if (razao >= 0.5) return CORES.alerta;
  return CORES.normal;
}

export default function HomeScreen() {
  const { materias, semana, faltas } = useApp();
  const [modalVisivel, setModalVisivel] = useState(false);

  const hoje = obterDataLocalHoje();
  const chaveDiaHoje = obterChaveDiaSemana(hoje);
  const nomeDiaHoje = obterNomeDiaSemana(hoje);
  const dataFormatada = formatarDataBR(hoje);

  const slotsHoje = (chaveDiaHoje && semana?.[chaveDiaHoje]) || [];
  const registrosHoje = Array.isArray(faltas?.[hoje]?.registros)
    ? faltas[hoje].registros
    : [];
  const slotsComFalta = new Set(registrosHoje.map((r) => r.slotIndex));
  const temFaltaHoje = registrosHoje.length > 0;

  // Cálculo de Frequência Geral e Consumo por Área
  const entradasMaterias = Object.entries(materias || {});
  let totalFaltasGeral = 0;
  let limiteTotalGeral = 0;
  const mapaAreas = {};

  for (const [id, materia] of entradasMaterias) {
    const faltasMat = totalFaltasMateria(materia, id, faltas);
    const limiteMat = Number(materia.limiteFaltas) || 0;

    totalFaltasGeral += faltasMat;
    limiteTotalGeral += limiteMat;

    const nomeArea = (materia.area || 'Sem área').trim();
    if (!mapaAreas[nomeArea]) {
      mapaAreas[nomeArea] = { totalFaltas: 0, limiteTotal: 0 };
    }
    mapaAreas[nomeArea].totalFaltas += faltasMat;
    mapaAreas[nomeArea].limiteTotal += limiteMat;
  }

  const consumoGeral =
    limiteTotalGeral > 0 ? totalFaltasGeral / limiteTotalGeral : 0;
  const frequenciaGeralPct = Math.max(
    0,
    Math.min(100, Math.round((1 - consumoGeral) * 100))
  );
  const corFrequencia = corPorRazao(consumoGeral);

  const listaAreas = Object.entries(mapaAreas)
    .map(([area, dados]) => {
      const razao =
        dados.limiteTotal > 0 ? dados.totalFaltas / dados.limiteTotal : 0;
      return {
        area,
        totalFaltas: dados.totalFaltas,
        limiteTotal: dados.limiteTotal,
        razao,
        percentual: Math.round(razao * 100),
        cor: corPorRazao(razao),
      };
    })
    .sort((a, b) => b.razao - a.razao);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Card: Aulas de Hoje */}
      <View style={styles.cardSecao}>
        <View style={styles.secaoCabecalho}>
          <Text style={styles.secaoTitulo}>Aulas de Hoje</Text>
          <Text style={styles.secaoSubtitulo}>
            {nomeDiaHoje} · {dataFormatada}
          </Text>
        </View>

        {slotsHoje.length === 0 ? (
          <View style={styles.vazioBox}>
            <Ionicons name="calendar-outline" size={28} color={CORES.borda} />
            <Text style={styles.vazioTexto}>
              Nenhuma aula cadastrada para hoje.
            </Text>
          </View>
        ) : (
          <View style={styles.listaSlots}>
            {slotsHoje.map((materiaId, slotIndex) => {
              const materia = materias?.[materiaId];
              const faltaRegistrada = slotsComFalta.has(slotIndex);

              if (!materia) {
                return (
                  <View key={`${materiaId}-${slotIndex}`} style={styles.slotItem}>
                    <View
                      style={[
                        styles.slotIndicador,
                        { backgroundColor: CORES.borda },
                      ]}
                    />
                    <Text style={styles.slotNome}>Matéria removida</Text>
                  </View>
                );
              }

              const cor = corConsumo(materia, materiaId, faltas);
              const pct = Math.round(
                percentualConsumo(materia, materiaId, faltas) * 100
              );

              return (
                <View key={`${materiaId}-${slotIndex}`} style={styles.slotItem}>
                  <View
                    style={[styles.slotIndicador, { backgroundColor: cor }]}
                  />
                  <View style={styles.slotInfo}>
                    <Text style={styles.slotNome} numberOfLines={1}>
                      {materia.nome}
                    </Text>
                    <Text style={styles.slotMeta}>{pct}% do limite</Text>
                  </View>
                  {faltaRegistrada && (
                    <View style={styles.seloFalta}>
                      <Text style={styles.seloFaltaTexto}>falta registrada</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}

        {slotsHoje.length > 0 && (
          <Pressable
            style={[
              styles.botaoAcao,
              temFaltaHoje ? styles.botaoEditar : styles.botaoFaltar,
            ]}
            onPress={() => setModalVisivel(true)}
          >
            <Ionicons
              name={temFaltaHoje ? 'create-outline' : 'hand-left-outline'}
              size={18}
              color={CORES.textoInverso}
            />
            <Text style={styles.botaoAcaoTexto}>
              {temFaltaHoje ? 'Editar Dia' : 'Faltar Hoje'}
            </Text>
          </Pressable>
        )}
      </View>

      {/* Card: Frequência Geral */}
      <View style={styles.cardSecao}>
        <View style={styles.secaoCabecalho}>
          <Text style={styles.secaoTitulo}>Frequência Geral</Text>
          <Text style={[styles.frequenciaValor, { color: corFrequencia }]}>
            {frequenciaGeralPct}%
          </Text>
        </View>

        <View style={styles.barraTrilho}>
          <View
            style={[
              styles.barraPreenchimento,
              {
                width: `${frequenciaGeralPct}%`,
                backgroundColor: corFrequencia,
              },
            ]}
          />
        </View>

        <Text style={styles.frequenciaLegenda}>
          {entradasMaterias.length === 0
            ? 'Nenhuma matéria cadastrada'
            : `${totalFaltasGeral} de ${limiteTotalGeral} faltas permitidas`}
        </Text>
      </View>

      {/* Card: Consumo por Área */}
      <View style={styles.cardSecao}>
        <Text style={[styles.secaoTitulo, { marginBottom: 12 }]}>
          Consumo por Área
        </Text>

        {listaAreas.length === 0 ? (
          <Text style={styles.vazioTexto}>
            Cadastre matérias para visualizar o consumo por área.
          </Text>
        ) : (
          <View style={styles.listaAreas}>
            {listaAreas.map((item) => (
              <View key={item.area} style={styles.areaItem}>
                <View style={styles.areaCabecalho}>
                  <Text style={styles.areaNome} numberOfLines={1}>
                    {item.area}
                  </Text>
                  <Text style={[styles.areaPct, { color: item.cor }]}>
                    {item.percentual}%
                  </Text>
                </View>
                <View style={styles.barraTrilho}>
                  <View
                    style={[
                      styles.barraPreenchimento,
                      {
                        width: `${Math.min(item.percentual, 100)}%`,
                        backgroundColor: item.cor,
                      },
                    ]}
                  />
                </View>
              </View>
            ))}
          </View>
        )}
      </View>

      <FaltasModal
        visivel={modalVisivel}
        data={hoje}
        onFechar={() => setModalVisivel(false)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },
  container: {
    padding: 16,
    gap: 14,
  },
  cardSecao: {
    backgroundColor: CORES.superficie,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CORES.borda,
    padding: 16,
  },
  secaoCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  secaoTitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: CORES.texto,
  },
  secaoSubtitulo: {
    fontSize: 13,
    color: CORES.textoSecundario,
    fontWeight: '500',
  },
  vazioBox: {
    alignItems: 'center',
    paddingVertical: 16,
    gap: 6,
  },
  vazioTexto: {
    fontSize: 13,
    color: CORES.textoSecundario,
    textAlign: 'center',
  },
  listaSlots: {
    gap: 8,
  },
  slotItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CORES.fundo,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    gap: 10,
  },
  slotIndicador: {
    width: 6,
    height: 28,
    borderRadius: 3,
  },
  slotInfo: {
    flex: 1,
  },
  slotNome: {
    fontSize: 14,
    fontWeight: '600',
    color: CORES.texto,
  },
  slotMeta: {
    fontSize: 12,
    color: CORES.textoSecundario,
    marginTop: 1,
  },
  seloFalta: {
    backgroundColor: CORES.critico + '1A',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  seloFaltaTexto: {
    fontSize: 11,
    fontWeight: '600',
    color: CORES.critico,
  },
  botaoAcao: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 8,
  },
  botaoFaltar: {
    backgroundColor: CORES.primaria,
  },
  botaoEditar: {
    backgroundColor: CORES.alerta,
  },
  botaoAcaoTexto: {
    fontSize: 15,
    fontWeight: '700',
    color: CORES.textoInverso,
  },
  frequenciaValor: {
    fontSize: 20,
    fontWeight: '800',
  },
  barraTrilho: {
    height: 8,
    borderRadius: 4,
    backgroundColor: CORES.neutro,
    overflow: 'hidden',
  },
  barraPreenchimento: {
    height: '100%',
    borderRadius: 4,
  },
  frequenciaLegenda: {
    marginTop: 8,
    fontSize: 12,
    color: CORES.textoSecundario,
  },
  listaAreas: {
    gap: 12,
  },
  areaItem: {
    gap: 4,
  },
  areaCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  areaNome: {
    fontSize: 13,
    fontWeight: '600',
    color: CORES.texto,
    flex: 1,
    marginRight: 8,
  },
  areaPct: {
    fontSize: 13,
    fontWeight: '700',
  },
});
