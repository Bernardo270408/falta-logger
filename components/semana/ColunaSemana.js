import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { CORES } from '../../util/theme';
import { styles } from '../../styles/SemanaScreen.styles';
import SlotAulaCard from './SlotAulaCard';

export default function ColunaSemana({
    chave,
    rotulo,
    slots,
    materias,
    faltas,
    onAddSlot,
    onReordenar,
    onRemoverSlot,
    salvando,
}) {
    return (
        <View style={styles.coluna}>
            <View style={styles.colunaHeader}>
                <Text style={styles.colunaRotulo}>{rotulo}</Text>
                <View style={styles.colunaBadge}>
                    <Text style={styles.colunaBadgeTexto}>{slots.length}</Text>
                </View>
            </View>

            <ScrollView
                style={styles.colunaScroll}
                showsVerticalScrollIndicator={false}
                nestedScrollEnabled
            >
                {slots.length === 0 && (
                    <Text style={styles.colunaVazia}>Sem aulas</Text>
                )}
                {slots.map((materiaId, index) => (
                    <SlotAulaCard
                        key={`${materiaId}-${index}`}
                        materiaId={materiaId}
                        index={index}
                        total={slots.length}
                        materia={materias[materiaId] || null}
                        faltas={faltas}
                        desabilitado={salvando}
                        onSubir={() => onReordenar(chave, index, index - 1)}
                        onDescer={() => onReordenar(chave, index, index + 1)}
                        onRemover={() => onRemoverSlot(chave, index)}
                    />
                ))}
            </ScrollView>

            <Pressable
                style={[styles.colunaBotaoAdd, salvando && styles.desabilitado]}
                onPress={() => onAddSlot(chave)}
                disabled={salvando}
            >
                <Ionicons name="add" size={18} color={CORES.primaria} />
            </Pressable>
        </View>
    );
}