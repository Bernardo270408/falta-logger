import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import AppButton from '../ui/AppButton';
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
            <AppButton
                title="Adicionar matéria"
                iconName="add"
                onPress={onAdicionar}
            />
        </View>
    );
}