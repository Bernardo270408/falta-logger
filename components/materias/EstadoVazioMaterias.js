import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { CORES } from '../../util/theme';
import { styles } from '../../styles/MateriasScreen.styles';

export default function EstadoVazioMaterias({ onAdicionar }) {
    return (
        <View style={styles.vazio}>
            <Ionicons name="book-outline" size={56} color={CORES.borda} />
            <Text style={styles.vazioTitulo}>Nenhuma matéria cadastrada</Text>
            <Text style={styles.vazioDescricao}>
                Adicione suas disciplinas para começar a registrar faltas.
            </Text>
            <Pressable style={styles.botaoPrimario} onPress={onAdicionar}>
                <Ionicons name="add" size={18} color={CORES.textoInverso} />
                <Text style={styles.botaoPrimarioTexto}>Adicionar Matéria</Text>
            </Pressable>
        </View>
    );
}