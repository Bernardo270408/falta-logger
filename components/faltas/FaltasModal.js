import { Ionicons } from '@expo/vector-icons';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { useFaltasDiaForm } from '../../hooks/useFaltasDiaForm';
import { CORES } from '../../util/theme';
import { styles } from '../../styles/FaltasModal.styles';
import FaltasSlotLista from './FaltasSlotLista';
import FormCampo from '../ui/FormCampo';

export default function FaltasModal({ visivel, data, onFechar }) {
  const {
    materias,
    slots,
    selecionados,
    motivo,
    salvando,
    erro,
    modoEdicao,
    nomeDia,
    dataFormatada,
    qtdMarcadas,
    totalSlots,
    alternarSlot,
    atualizarMotivo,
    confirmar,
  } = useFaltasDiaForm({ visivel, data, onFechar });

  const limparDia = qtdMarcadas === 0 && modoEdicao;

  return (
    <Modal
      visible={visivel}
      animationType="slide"
      transparent
      onRequestClose={salvando ? undefined : onFechar}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <View style={styles.container}>
          <View style={styles.cabecalho}>
            <View style={styles.tituloGrupo}>
              <Text style={styles.titulo}>Faltando dia {dataFormatada}</Text>
              <Text style={styles.subtitulo}>
                {nomeDia} • {qtdMarcadas} de {totalSlots}{' '}
                {totalSlots === 1 ? 'aula marcada' : 'aulas marcadas'}
              </Text>
            </View>
            <Pressable
              onPress={onFechar}
              disabled={salvando}
              hitSlop={8}
              style={styles.botaoFechar}
            >
              <Ionicons name="close" size={22} color={CORES.textoSecundario} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.conteudo}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.secaoLabel}>Aulas do dia</Text>

            <FaltasSlotLista
              slots={slots}
              materias={materias}
              selecionados={selecionados}
              desabilitado={salvando}
              onAlternar={alternarSlot}
            />

            {totalSlots > 0 && qtdMarcadas === 0 && (
              <View style={styles.avisoNeutro}>
                <Ionicons
                  name="information-circle-outline"
                  size={16}
                  color={CORES.textoSecundario}
                />
                <Text style={styles.avisoNeutroTexto}>
                  {modoEdicao
                    ? 'Todas as aulas foram desmarcadas. Ao confirmar, o registro deste dia será removido.'
                    : 'Nenhuma aula marcada. Ao confirmar, nenhuma falta será registrada.'}
                </Text>
              </View>
            )}

            <FormCampo
              label="Motivo (opcional)"
              valor={motivo}
              onMudar={atualizarMotivo}
              placeholder="Ex.: Consulta médica, atestado, imprevisto..."
              desabilitado={salvando}
              multiline
              maxLength={200}
            />

            {Boolean(erro) && (
              <View style={styles.erroBox}>
                <Ionicons
                  name="alert-circle-outline"
                  size={16}
                  color={CORES.critico}
                />
                <Text style={styles.erroTexto}>{erro}</Text>
              </View>
            )}
          </ScrollView>

          <View style={styles.rodape}>
            <Pressable
              onPress={onFechar}
              disabled={salvando}
              style={[styles.botao, styles.botaoCancelar]}
            >
              <Text style={styles.botaoCancelarTexto}>Cancelar</Text>
            </Pressable>

            <Pressable
              onPress={confirmar}
              disabled={salvando || totalSlots === 0}
              style={[
                styles.botao,
                styles.botaoConfirmar,
                limparDia && styles.botaoRemover,
                (salvando || totalSlots === 0) && styles.botaoDesabilitado,
              ]}
            >
              {salvando ? (
                <ActivityIndicator size="small" color={CORES.textoInverso} />
              ) : (
                <Text style={styles.botaoConfirmarTexto}>
                  {limparDia ? 'Limpar Dia' : 'Confirmar'}
                </Text>
              )}
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}