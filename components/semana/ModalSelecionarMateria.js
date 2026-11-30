import { Ionicons } from '@expo/vector-icons';
import { FlatList, Modal, Pressable, Text, View } from 'react-native';
import { corConsumo, totalFaltasMateria } from '../../context/AppContext';
import { CORES } from '../../util/theme';
import { styles } from '../../styles/SemanaScreen.styles';

export default function ModalSelecionarMateria({
    visivel,
    materias,
    faltas,
    onSelecionar,
    onFechar,
    onIrCriar,
}) {
    const lista = Object.entries(materias || {});

    return (
        <Modal
            visible={visivel}
            transparent
            animationType="slide"
            onRequestClose={onFechar}
        >
            <View style={styles.modalOverlay}>
                <View style={[styles.modalCaixa, styles.modalCaixaLarga]}>
                    <View style={styles.modalCabecalho}>
                        <Text style={styles.modalTitulo}>Selecionar Matéria</Text>
                        <Pressable
                            accessibilityRole="button"
                            accessibilityLabel="Fechar seleção de matéria"
                            onPress={onFechar}
                            style={styles.modalFechar}
                        >
                            <Ionicons name="close" size={22} color={CORES.textoSecundario} />
                        </Pressable>
                    </View>

                    {lista.length === 0 ? (
                        <View style={styles.seletorVazio}>
                            <Ionicons name="book-outline" size={36} color={CORES.borda} />
                            <Text style={styles.seletorVazioTexto}>
                                Nenhuma matéria cadastrada ainda.
                            </Text>
                            <Pressable style={styles.seletorCriarBotao} onPress={onIrCriar}>
                                <Text style={styles.seletorCriarTexto}>Criar nova matéria</Text>
                            </Pressable>
                        </View>
                    ) : (
                        <FlatList
                            data={lista}
                            keyExtractor={([id]) => id}
                            style={styles.seletorLista}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item: [id, materia] }) => {
                                const cor = corConsumo(materia, id, faltas);
                                const total = totalFaltasMateria(materia, id, faltas);
                                const limite = Number(materia.limiteFaltas) || 1;

                                return (
                                    <Pressable
                                        accessibilityRole="button"
                                        accessibilityLabel={`Adicionar ${materia.nome} à grade`}
                                        style={({ pressed }) => [
                                            styles.seletorItem,
                                            pressed && styles.seletorItemPressed,
                                        ]}
                                        onPress={() => onSelecionar(id)}
                                    >
                                        <View
                                            style={[styles.seletorItemDot, { backgroundColor: cor }]}
                                        />
                                        <View style={styles.seletorItemInfo}>
                                            <Text style={styles.seletorItemNome} numberOfLines={1}>
                                                {materia.nome}
                                            </Text>
                                            <Text style={styles.seletorItemSub}>
                                                {materia.area} · {total}/{limite} faltas
                                            </Text>
                                        </View>
                                        <Ionicons name="add" size={20} color={CORES.primaria} />
                                    </Pressable>
                                );
                            }}
                        />
                    )}
                </View>
            </View>
        </Modal>
    );
}