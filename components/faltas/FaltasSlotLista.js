import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { CORES } from '../../util/theme';
import { styles } from '../../styles/FaltasModal.styles';

export default function FaltasSlotLista({
  slots,
  materias,
  selecionados,
  desabilitado,
  onAlternar,
}) {
  if (!slots.length) {
    return (
      <View style={styles.vazioBox}>
        <Text style={styles.vazioTexto}>
          Nenhuma aula cadastrada para este dia da semana.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.listaSlots}>
      {slots.map((materiaId, slotIndex) => {
        const materia = materias?.[materiaId];
        const marcado = selecionados.includes(slotIndex);

        return (
          <Pressable
            key={`${slotIndex}-${materiaId}`}
            accessibilityRole="checkbox"
            accessibilityLabel={`${materia?.nome || 'Matéria removida'}, aula ${slotIndex + 1}`}
            accessibilityState={{ checked: marcado, disabled: desabilitado }}
            onPress={() => onAlternar(slotIndex)}
            disabled={desabilitado}
            style={[styles.slotItem, marcado && styles.slotItemMarcado]}
          >
            <View style={[styles.checkbox, marcado && styles.checkboxMarcado]}>
              {marcado && (
                <Ionicons
                  name="checkmark"
                  size={15}
                  color={CORES.textoInverso}
                />
              )}
            </View>

            <View style={styles.slotInfo}>
              <Text style={styles.slotNome} numberOfLines={1}>
                {materia?.nome || '[Matéria removida]'}
              </Text>
              <Text style={styles.slotDetalhe}>
                {slotIndex + 1}ª aula
                {materia?.area ? ` • ${materia.area}` : ''}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}