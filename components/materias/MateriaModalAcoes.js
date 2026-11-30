import { View } from 'react-native';
import AppButton from '../ui/AppButton';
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
        <AppButton
          title="Excluir"
          iconName="trash-outline"
          variant="danger"
          style={[styles.botaoExcluir, ocupado && styles.desabilitado]}
          onPress={onExcluir}
          disabled={ocupado}
        />
      )}

      <AppButton
        title={modoEdicao ? 'Salvar alterações' : 'Adicionar matéria'}
        iconName={modoEdicao ? 'checkmark-outline' : 'add-outline'}
        loading={ocupado}
        style={[styles.botaoSalvar, ocupado && styles.desabilitado]}
        onPress={onSalvar}
        disabled={ocupado}
      />
    </View>
  );
}