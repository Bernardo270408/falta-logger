import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CORES } from '../../util/theme';

export default function AreaSugestoes({
  areas,
  areaAtual,
  onSelecionar,
  desabilitado = false,
}) {
  if (!areas?.length) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Áreas existentes:</Text>
      <View style={styles.pilulas}>
        {areas.map((area) => {
          const selecionada = areaAtual === area;
          return (
            <Pressable
              key={area}
              style={[styles.pilula, selecionada && styles.pilulaSelecionada]}
              onPress={() => onSelecionar(area)}
              disabled={desabilitado}
            >
              <Text
                style={[
                  styles.pilulaTexto,
                  selecionada && styles.pilulaTextoSelecionada,
                ]}
              >
                {area}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: -6,
    marginBottom: 16,
  },
  titulo: {
    fontSize: 12,
    color: CORES.textoSecundario,
    marginBottom: 6,
  },
  pilulas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  pilula: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: CORES.borda,
    backgroundColor: CORES.fundo,
  },
  pilulaSelecionada: {
    borderColor: CORES.primaria,
    backgroundColor: CORES.primaria + '15',
  },
  pilulaTexto: {
    fontSize: 12,
    color: CORES.textoSecundario,
  },
  pilulaTextoSelecionado: {
    color: CORES.primaria,
    fontWeight: '600',
  },
});