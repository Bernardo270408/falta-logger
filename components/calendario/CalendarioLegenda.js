import { Text, View } from 'react-native';
import { formatarDataBR } from '../../util/date';
import { CORES } from '../../util/theme';
import { styles } from '../../styles/CalendarioScreen.styles';

function ItemLegenda({ cor, label }) {
    return (
        <View style={styles.legendaItem}>
            <View style={[styles.legendaAmostra, { backgroundColor: cor }]} />
            <Text style={styles.legendaTexto}>{label}</Text>
        </View>
    );
}

export default function CalendarioLegenda({ dataInstalacao }) {
    return (
        <View style={styles.legendaCard}>
            <Text style={styles.legendaTitulo}>Legenda</Text>
            <View style={styles.legendaLista}>
                <ItemLegenda cor={CORES.neutro} label="Sem falta" />
                <ItemLegenda cor={CORES.alerta} label="Falta parcial" />
                <ItemLegenda cor={CORES.critico} label="Falta completa" />
                <ItemLegenda cor={CORES.bloqueado} label="Anterior ao app" />
                <View style={styles.legendaItem}>
                    <View style={[styles.legendaAmostra, styles.legendaHojeAmostra]} />
                    <Text style={styles.legendaTexto}>Hoje</Text>
                </View>
            </View>

            {dataInstalacao && (
                <Text style={styles.infoInstalacao}>
                    Início do controle: {formatarDataBR(dataInstalacao)}. Toque em
                    qualquer dia ativo com aulas para registrar ou editar faltas.
                </Text>
            )}
        </View>
    );
}