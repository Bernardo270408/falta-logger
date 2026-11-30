import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import {
    corConsumo,
    percentualConsumo,
    totalFaltasMateria,
} from '../../context/AppContext';
import { formatarPercentualConsumo } from '../../util/semanaGrade';
import { CORES } from '../../util/theme';
import { styles } from '../../styles/SemanaScreen.styles';

export default function SlotAulaCard({
    materiaId,
    index,
    total,
    materia,
    faltas,
    onSubir,
    onDescer,
    onRemover,
    desabilitado,
}) {
    if (!materia) {
        return (
            <View style={[styles.card, styles.cardOrfao]}>
                <Text style={styles.cardOrfaoTexto} numberOfLines={1}>
                    [matéria removida]
                </Text>
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Remover matéria excluída da grade"
                    onPress={onRemover}
                    hitSlop={6}
                    disabled={desabilitado}
                    style={styles.cardBotaoRemover}
                >
                    <Ionicons name="close" size={14} color={CORES.textoSecundario} />
                </Pressable>
            </View>
        );
    }

    const cor = corConsumo(materia, materiaId, faltas);
    const pct = percentualConsumo(materia, materiaId, faltas);
    const totalFaltas = totalFaltasMateria(materia, materiaId, faltas);
    const limite = Number(materia.limiteFaltas) || 1;
    const noTopo = index === 0;
    const naBase = index === total - 1;

    return (
        <View style={[styles.card, { borderLeftColor: cor }]}>
            <Text style={styles.cardNome} numberOfLines={2}>
                {materia.nome}
            </Text>

            <View style={styles.cardIndicador}>
                <View style={[styles.cardPonto, { backgroundColor: cor }]} />
                <Text style={[styles.cardPct, { color: cor }]}>
                    {totalFaltas}/{limite} ({formatarPercentualConsumo(pct)})
                </Text>
            </View>

            <View style={styles.cardControles}>
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Mover ${materia.nome} para cima`}
                    onPress={onSubir}
                    hitSlop={6}
                    disabled={desabilitado || noTopo}
                    style={[styles.cardBotao, (desabilitado || noTopo) && styles.cardBotaoInativo]}
                >
                    <Ionicons
                        name="chevron-up"
                        size={18}
                        color={noTopo ? CORES.borda : CORES.textoSecundario}
                    />
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Mover ${materia.nome} para baixo`}
                    onPress={onDescer}
                    hitSlop={6}
                    disabled={desabilitado || naBase}
                    style={[styles.cardBotao, (desabilitado || naBase) && styles.cardBotaoInativo]}
                >
                    <Ionicons
                        name="chevron-down"
                        size={18}
                        color={naBase ? CORES.borda : CORES.textoSecundario}
                    />
                </Pressable>

                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Remover ${materia.nome} da grade`}
                    onPress={onRemover}
                    hitSlop={6}
                    disabled={desabilitado}
                    style={styles.cardBotaoRemover}
                >
                    <Ionicons name="close" size={18} color={CORES.textoSecundario} />
                </Pressable>
            </View>
        </View>
    );
}