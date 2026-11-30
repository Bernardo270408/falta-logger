import { Ionicons } from '@expo/vector-icons';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMateriaForm } from '../../hooks/useMateriaForm';
import { CORES } from '../../util/theme';
import AreaSugestoes from './AreaSugestoes';
import FormCampo from '../ui/FormCampo';
import { styles } from '../../styles/MateriaModal.styles';
import MateriaModalAcoes from './MateriaModalAcoes';

export default function MateriaModal({
  visivel,
  materiaInicial = null,
  onFechar,
  onSalvar,
}) {
  const insets = useSafeAreaInsets();
  const {
    modoEdicao,
    form,
    erros,
    areasUnicas,
    ocupado,
    atualizarCampo,
    salvar,
    confirmarExclusao,
  } = useMateriaForm({ visivel, materiaInicial, onFechar, onSalvar });

  return (
    <Modal
      visible={visivel}
      animationType="slide"
      transparent
      onRequestClose={onFechar}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View
          style={[
            styles.sheet,
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
        >
          <View style={styles.cabecalho}>
            <Text style={styles.cabecalhoTitulo}>
              {modoEdicao ? 'Editar Matéria' : 'Nova Matéria'}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Fechar formulário de matéria"
              style={styles.botaoFechar}
              onPress={onFechar}
              hitSlop={8}
              disabled={ocupado}
            >
              <Ionicons name="close" size={24} color={CORES.textoSecundario} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <FormCampo
              label="Nome da Matéria *"
              valor={form.nome}
              onMudar={(v) => atualizarCampo('nome', v)}
              erro={erros.nome}
              placeholder="Ex: Matemática Discreta"
              desabilitado={ocupado}
            />

            <FormCampo
              label="Professor"
              valor={form.professor}
              onMudar={(v) => atualizarCampo('professor', v)}
              placeholder="Ex: Prof. Silva"
              desabilitado={ocupado}
            />

            <FormCampo
              label="Área de Conhecimento *"
              valor={form.area}
              onMudar={(v) => atualizarCampo('area', v)}
              erro={erros.area}
              placeholder="Ex: Exatas"
              desabilitado={ocupado}
            />

            <AreaSugestoes
              areas={areasUnicas}
              areaAtual={form.area}
              onSelecionar={(area) => atualizarCampo('area', area)}
              desabilitado={ocupado}
            />

            <FormCampo
              label="Faltas Pré-Registro *"
              valor={form.faltasPreRegistro}
              onMudar={(v) => atualizarCampo('faltasPreRegistro', v)}
              erro={erros.faltasPreRegistro}
              placeholder="0"
              teclado="number-pad"
              desabilitado={ocupado}
              dica="Faltas já contabilizadas no SUAP antes de instalar o app."
            />

            <FormCampo
              label="Limite de Faltas *"
              valor={form.limiteFaltas}
              onMudar={(v) => atualizarCampo('limiteFaltas', v)}
              erro={erros.limiteFaltas}
              placeholder="Ex: 15"
              teclado="number-pad"
              desabilitado={ocupado}
              dica="Número máximo de faltas permitidas na disciplina."
            />

            {erros.geral ? (
              <View style={styles.erroGeral}>
                <Ionicons
                  name="alert-circle-outline"
                  size={16}
                  color={CORES.critico}
                />
                <Text style={styles.erroGeralTexto}>{erros.geral}</Text>
              </View>
            ) : null}

            <MateriaModalAcoes
              modoEdicao={modoEdicao}
              ocupado={ocupado}
              onExcluir={confirmarExclusao}
              onSalvar={salvar}
            />

            <View style={styles.espacoTeclado} />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}