import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import AppButton from '../ui/AppButton';
import SurfaceCard from '../ui/SurfaceCard';
import { CORES } from '../../util/theme';
import { styles } from '../../styles/HomeScreen.styles';

export default function AulasHojeCard({
    nomeDiaHoje,
    dataFormatada,
    slotsHoje,
    temFaltaHoje,
    onAbrirModal,
    onAbrirSemana,
}) {
    return (
        <SurfaceCard>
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
                        Nenhuma aula na sua grade para hoje.
                    </Text>
                    <AppButton
                        title="Organizar grade semanal"
                        iconName="calendar-outline"
                        variant="secondary"
                        onPress={onAbrirSemana}
                        style={styles.vazioAcao}
                    />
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
                <AppButton
                    title={temFaltaHoje ? 'Editar registro de hoje' : 'Registrar falta'}
                    iconName={temFaltaHoje ? 'create-outline' : 'hand-left-outline'}
                    variant={temFaltaHoje ? 'warning' : 'primary'}
                    onPress={onAbrirModal}
                    style={styles.botaoAcao}
                />
            )}
        </SurfaceCard>
    );
}