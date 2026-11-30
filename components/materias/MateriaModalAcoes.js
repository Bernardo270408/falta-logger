import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { CORES } from '../../util/theme';
import { styles } from '../../styles/MateriaModal.styles';

export default function MateriaModalAcoes({
  modoEdicao,
  ocupado,
  onExcluir,
  onSalvar,
}) {
  return (
    <View style={styles.acoes}>
      {modoEdicao && (
        <Pressable
          style={[styles.botaoExcluir, ocupado && styles.desabilitado]}
          onPress={onExcluir}
          disabled={ocupado}
        >
          <Ionicons name="trash-outline" size={16} color={CORES.critico} />
          <Text style={styles.botaoExcluirTexto}>Excluir</Text>
        </Pressable>
      )}

      <Pressable
        style={[styles.botaoSalvar, ocupado && styles.desabilitado]}
        onPress={onSalvar}
        disabled={ocupado}
      >
        {ocupado ? (
          <ActivityIndicator size="small" color={CORES.textoInverso} />
        ) : (
          <>
            <Ionicons
              name={modoEdicao ? 'checkmark-outline' : 'add-outline'}
              size={18}
              color={CORES.textoInverso}
            />
            <Text style={styles.botaoSalvarTexto}>
              {modoEdicao ? 'Salvar alterações' : 'Adicionar matéria'}
            </Text>
          </>
        )}
      </Pressable>
    </View>
  );
}