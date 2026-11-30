import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, Text, View } from 'react-native';
import { CORES } from '../../util/theme';
import { styles } from '../../styles/SemanaScreen.styles';

export default function ModalEscolhaMateria({
    visivel,
    onSim,
    onNao,
    onFechar,
}) {
    return (
        <Modal
            visible={visivel}
            transparent
            animationType="fade"
            onRequestClose={onFechar}
        >
            <Pressable style={styles.modalOverlay} onPress={onFechar}>
                <View style={styles.modalCaixa}>
                    <Text style={styles.modalTitulo}>Adicionar aula</Text>
                    <Text style={styles.modalSubtitulo}>Usar matéria já cadastrada?</Text>

                    <View style={styles.modalBotoes}>
                        <Pressable
                            accessibilityRole="button"
                            style={[styles.modalBotao, styles.modalBotaoSim]}
                            onPress={onSim}
                        >
                            <Ionicons
                                name="checkmark-circle-outline"
                                size={18}
                                color={CORES.textoInverso}
                            />
                            <Text style={styles.modalBotaoSimTexto}>Sim</Text>
                        </Pressable>

                        <Pressable
                            accessibilityRole="button"
                            style={[styles.modalBotao, styles.modalBotaoNao]}
                            onPress={onNao}
                        >
                            <Ionicons
                                name="add-circle-outline"
                                size={18}
                                color={CORES.primaria}
                            />
                            <Text style={styles.modalBotaoNaoTexto}>Não, criar nova</Text>
                        </Pressable>
                    </View>

                    <Pressable
                        accessibilityRole="button"
                        onPress={onFechar}
                        style={styles.modalCancelar}
                    >
                        <Text style={styles.modalCancelarTexto}>Cancelar</Text>
                    </Pressable>
                </View>
            </Pressable>
        </Modal>
    );
}