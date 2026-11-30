import { ScrollView, Text, View } from 'react-native';
import AppButton from '../ui/AppButton';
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
                    <Text style={styles.colunaVazia}>Adicione a primeira aula</Text>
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

            <AppButton
                title={salvando ? 'Salvando...' : 'Adicionar aula'}
                iconName="add"
                variant="ghost"
                onPress={() => onAddSlot(chave)}
                loading={salvando}
                style={styles.colunaBotaoAdd}
            />
        </View>
    );
}