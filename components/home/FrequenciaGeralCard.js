import { Text, View } from 'react-native';
import { styles } from '../../styles/HomeScreen.styles';

export default function FrequenciaGeralCard({ resumo }) {
    const {
        temMaterias,
        totalFaltasGeral,
        limiteTotalGeral,
        frequenciaGeralPct,
        corFrequencia,
    } = resumo;

    return (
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
                {!temMaterias
                    ? 'Nenhuma matéria cadastrada'
                    : `${totalFaltasGeral} de ${limiteTotalGeral} faltas permitidas`}
            </Text>
        </View>
    );
}