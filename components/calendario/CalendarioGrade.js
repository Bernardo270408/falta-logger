import { Pressable, Text, View } from 'react-native';
import { statusDiaCalendario } from '../../context/AppContext';
import { ESTILOS_STATUS_CALENDARIO } from '../../util/calendarioGrade';
import { NOMES_DIAS_SEMANA } from '../../util/date';
import { styles } from '../../styles/CalendarioScreen.styles';

export default function CalendarioGrade({
    semanas,
    hojeISO,
    config,
    semana,
    faltas,
    onSelecionarData,
}) {
    return (
        <View style={styles.gradeCard}>
            <View style={styles.linhaSemana}>
                {NOMES_DIAS_SEMANA.map((nome) => (
                    <View key={nome} style={styles.cabecalhoDia}>
                        <Text style={styles.cabecalhoDiaTexto}>{nome}</Text>
                    </View>
                ))}
            </View>

            {semanas.map((linha, idxLinha) => (
                <View key={idxLinha} style={styles.linhaSemana}>
                    {linha.map((celula, idxCol) => {
                        if (!celula) {
                            return <View key={`vazio-${idxCol}`} style={styles.celulaVazia} />;
                        }

                        const { dia, dataISO } = celula;
                        const status = statusDiaCalendario(dataISO, config, semana, faltas);
                        const ehHoje = dataISO === hojeISO;
                        const tocavel = status !== 'bloqueado' && status !== 'sem_aula';
                        const estiloStatus = ESTILOS_STATUS_CALENDARIO[status];

                        return (
                            <View key={dataISO} style={styles.celulaWrapper}>
                                <Pressable
                                    accessibilityRole="button"
                                    accessibilityLabel={`Dia ${dia}${status === 'bloqueado' ? ', anterior ao início do app' : ''}`}
                                    accessibilityState={{ disabled: !tocavel }}
                                    onPress={() => {
                                        if (tocavel) onSelecionarData(dataISO);
                                    }}
                                    disabled={!tocavel}
                                    hitSlop={4}
                                    style={[
                                        styles.diaBotao,
                                        {
                                            backgroundColor: estiloStatus.fundo,
                                            opacity: estiloStatus.opacidade,
                                        },
                                        ehHoje && styles.diaHojeBorda,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.diaNumero,
                                            { color: estiloStatus.texto },
                                            ehHoje && styles.diaHojeNumero,
                                        ]}
                                    >
                                        {dia}
                                    </Text>
                                    {ehHoje && <View style={styles.pontoHoje} />}
                                </Pressable>
                            </View>
                        );
                    })}
                </View>
            ))}
        </View>
    );
}