import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { NOMES_MESES } from '../../util/date';
import { CORES } from '../../util/theme';
import { styles } from '../../styles/CalendarioScreen.styles';

export default function CalendarioNavegacao({
    mesVisivel,
    estaNoMesAtual,
    onAnterior,
    onProximo,
    onIrParaHoje,
}) {
    return (
        <View style={styles.navegacaoMes}>
            <Pressable
                accessibilityRole="button"
                accessibilityLabel="Mês anterior"
                onPress={onAnterior}
                style={styles.botaoMes}
            >
                <Ionicons name="chevron-back" size={22} color={CORES.texto} />
            </Pressable>

            <View style={styles.tituloMesGrupo}>
                <Text style={styles.tituloMes}>
                    {NOMES_MESES[mesVisivel.mes]} {mesVisivel.ano}
                </Text>
                {!estaNoMesAtual && (
                    <Pressable
                        accessibilityRole="button"
                        onPress={onIrParaHoje}
                        style={styles.chipHoje}
                    >
                        <Text style={styles.chipHojeTexto}>Ir para hoje</Text>
                    </Pressable>
                )}
            </View>

            <Pressable
                accessibilityRole="button"
                accessibilityLabel="Próximo mês"
                onPress={onProximo}
                style={styles.botaoMes}
            >
                <Ionicons name="chevron-forward" size={22} color={CORES.texto} />
            </Pressable>
        </View>
    );
}