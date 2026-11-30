import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { CORES } from '../../util/theme';
import { styles } from '../../styles/HomeScreen.styles';

export default function AulasHojeCard({
    nomeDiaHoje,
    dataFormatada,
    slotsHoje,
    temFaltaHoje,
    onAbrirModal,
}) {
    return (
        <View style={styles.cardSecao}>
            <View style={styles.secaoCabecalho}>
                <Text style={styles.secaoTitulo}>Aulas de Hoje</Text>
                <Text style={styles.secaoSubtitulo}>
                    {nomeDiaHoje} · {dataFormatada}
                </Text>
            </View>

            {slotsHoje.length === 0 ? (
                <View style={styles.vazioBox}>
                    <Ionicons name="calendar-outline" size={28} color={CORES.borda} />
                    <Text style={styles.vazioTexto}>
                        Nenhuma aula cadastrada para hoje.
                    </Text>
                </View>
            ) : (
                <View style={styles.listaSlots}>
                    {slotsHoje.map((slot) => {
                        if (slot.removida) {
                            return (
                                <View key={slot.chave} style={styles.slotItem}>
                                    <View
                                        style={[
                                            styles.slotIndicador,
                                            { backgroundColor: CORES.borda },
                                        ]}
                                    />
                                    <Text style={styles.slotNome}>{slot.nome}</Text>
                                </View>
                            );
                        }

                        return (
                            <View key={slot.chave} style={styles.slotItem}>
                                <View
                                    style={[styles.slotIndicador, { backgroundColor: slot.cor }]}
                                />
                                <View style={styles.slotInfo}>
                                    <Text style={styles.slotNome} numberOfLines={1}>
                                        {slot.nome}
                                    </Text>
                                    <Text style={styles.slotMeta}>{slot.pct}% do limite</Text>
                                </View>
                                {slot.faltaRegistrada && (
                                    <View style={styles.seloFalta}>
                                        <Text style={styles.seloFaltaTexto}>falta registrada</Text>
                                    </View>
                                )}
                            </View>
                        );
                    })}
                </View>
            )}

            {slotsHoje.length > 0 && (
                <Pressable
                    style={[
                        styles.botaoAcao,
                        temFaltaHoje ? styles.botaoEditar : styles.botaoFaltar,
                    ]}
                    onPress={onAbrirModal}
                >
                    <Ionicons
                        name={temFaltaHoje ? 'create-outline' : 'hand-left-outline'}
                        size={18}
                        color={CORES.textoInverso}
                    />
                    <Text style={styles.botaoAcaoTexto}>
                        {temFaltaHoje ? 'Editar Dia' : 'Faltar Hoje'}
                    </Text>
                </Pressable>
            )}
        </View>
    );
}