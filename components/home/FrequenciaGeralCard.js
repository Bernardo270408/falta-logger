import { Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import AppButton from '../ui/AppButton';
import SurfaceCard from '../ui/SurfaceCard';
import { styles } from '../../styles/HomeScreen.styles';
import { CORES } from '../../util/theme';

const GRAFICO_TAMANHO = 112;
const GRAFICO_CENTRO = GRAFICO_TAMANHO / 2;
const GRAFICO_RAIO = 52;

function criarFatia(porcentagem) {
    if (porcentagem <= 0 || porcentagem >= 100) return null;

    const angulo = (porcentagem / 100) * 2 * Math.PI;
    const inicio = -Math.PI / 2;
    const fim = inicio + angulo;
    const xInicio = GRAFICO_CENTRO + GRAFICO_RAIO * Math.cos(inicio);
    const yInicio = GRAFICO_CENTRO + GRAFICO_RAIO * Math.sin(inicio);
    const xFim = GRAFICO_CENTRO + GRAFICO_RAIO * Math.cos(fim);
    const yFim = GRAFICO_CENTRO + GRAFICO_RAIO * Math.sin(fim);

    return [
        `M ${GRAFICO_CENTRO} ${GRAFICO_CENTRO}`,
        `L ${xInicio} ${yInicio}`,
        `A ${GRAFICO_RAIO} ${GRAFICO_RAIO} 0 ${angulo > Math.PI ? 1 : 0} 1 ${xFim} ${yFim}`,
        'Z',
    ].join(' ');
}

export default function FrequenciaGeralCard({ resumo, onAdicionarMateria }) {
    const {
        temMaterias,
        totalFaltasGeral,
        limiteTotalGeral,
        frequenciaGeralPct,
        corFrequencia,
    } = resumo;

    const fatiaFrequencia = criarFatia(frequenciaGeralPct);

    return (
        <SurfaceCard>
            <Text style={[styles.secaoTitulo, styles.tituloComMargem]}>
                Frequência Geral
            </Text>

            <View style={styles.frequenciaConteudo}>
                <Svg
                    width={GRAFICO_TAMANHO}
                    height={GRAFICO_TAMANHO}
                    viewBox={`0 0 ${GRAFICO_TAMANHO} ${GRAFICO_TAMANHO}`}
                >
                    <Circle
                        cx={GRAFICO_CENTRO}
                        cy={GRAFICO_CENTRO}
                        r={GRAFICO_RAIO}
                        fill={!temMaterias ? CORES.neutro : CORES.faltas}
                    />
                    {temMaterias && frequenciaGeralPct === 100 ? (
                        <Circle
                            cx={GRAFICO_CENTRO}
                            cy={GRAFICO_CENTRO}
                            r={GRAFICO_RAIO}
                            fill={CORES.frequencia}
                        />
                    ) : null}
                    {temMaterias && fatiaFrequencia ? (
                        <Path d={fatiaFrequencia} fill={CORES.frequencia} />
                    ) : null}
                </Svg>

                <View style={styles.frequenciaResumo}>
                    <Text style={[styles.frequenciaValor, { color: corFrequencia }]}>
                        {temMaterias ? `${frequenciaGeralPct}%` : '—'}
                    </Text>
                    <Text style={styles.frequenciaLegenda}>
                        {!temMaterias
                            ? 'Nenhuma matéria cadastrada'
                            : `${totalFaltasGeral} de ${limiteTotalGeral} faltas permitidas`}
                    </Text>
                    {temMaterias ? (
                        <View style={styles.frequenciaLegendaGrafico}>
                            <View style={styles.frequenciaLegendaItem}>
                                <View
                                    style={[
                                        styles.frequenciaLegendaCor,
                                        { backgroundColor: CORES.frequencia },
                                    ]}
                                />
                                <Text style={styles.frequenciaLegendaTexto}>Presença</Text>
                            </View>
                            <View style={styles.frequenciaLegendaItem}>
                                <View
                                    style={[
                                        styles.frequenciaLegendaCor,
                                        { backgroundColor: CORES.faltas },
                                    ]}
                                />
                                <Text style={styles.frequenciaLegendaTexto}>Faltas</Text>
                            </View>
                        </View>
                    ) : null}
                </View>
            </View>
            {!temMaterias ? (
                <AppButton
                    title="Cadastrar matérias"
                    iconName="add"
                    onPress={onAdicionarMateria}
                    style={styles.botaoCadastrar}
                />
            ) : null}
        </SurfaceCard>
    );
}