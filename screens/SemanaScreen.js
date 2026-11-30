import { Ionicons } from '@expo/vector-icons';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import MateriaModal from '../components/materias/MateriaModal';
import ColunaSemana from '../components/semana/ColunaSemana';
import ModalEscolhaMateria from '../components/semana/ModalEscolhaMateria';
import ModalSelecionarMateria from '../components/semana/ModalSelecionarMateria';
import { styles } from '../components/semana/SemanaScreen.styles';
import { useSemanaGrade } from '../hooks/useSemanaGrade';
import { COLUNAS_SEMANA } from '../util/semanaGrade';
import { CORES } from '../util/theme';

export default function SemanaScreen() {
  const {
    semana,
    materias,
    faltas,
    isLoading,
    salvandoDia,
    erro,
    limparErro,
    modalEscolha,
    modalSeletor,
    modalNovaMateria,
    abrirEscolha,
    fecharModais,
    fecharNovaMateria,
    escolherExistente,
    escolherCriarNova,
    irCriarDoSeletor,
    selecionarMateriaExistente,
    salvarNovaMateriaNoSlot,
    handleReordenar,
    handleRemoverSlot,
  } = useSemanaGrade();

  return (
    <View style={styles.container}>
      {isLoading && (
        <View style={styles.loadingBanner}>
          <ActivityIndicator size="small" color={CORES.primaria} />
          <Text style={styles.loadingTexto}>Sincronizando…</Text>
        </View>
      )}

      {Boolean(erro) && (
        <View style={styles.erroBanner}>
          <Ionicons
            name="alert-circle-outline"
            size={16}
            color={CORES.critico}
          />
          <Text style={styles.erroBannerTexto}>{erro}</Text>
          <Pressable onPress={limparErro} hitSlop={8}>
            <Ionicons name="close" size={16} color={CORES.critico} />
          </Pressable>
        </View>
      )}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.quadro}
        directionalLockEnabled={false}
      >
        {COLUNAS_SEMANA.map(({ chave, rotulo }) => (
          <ColunaSemana
            key={chave}
            chave={chave}
            rotulo={rotulo}
            slots={semana[chave] || []}
            materias={materias}
            faltas={faltas}
            onAddSlot={abrirEscolha}
            onReordenar={handleReordenar}
            onRemoverSlot={handleRemoverSlot}
            salvando={salvandoDia === chave}
          />
        ))}
      </ScrollView>

      <ModalEscolhaMateria
        visivel={modalEscolha}
        onSim={escolherExistente}
        onNao={escolherCriarNova}
        onFechar={fecharModais}
      />

      <ModalSelecionarMateria
        visivel={modalSeletor}
        materias={materias}
        faltas={faltas}
        onSelecionar={selecionarMateriaExistente}
        onFechar={fecharModais}
        onIrCriar={irCriarDoSeletor}
      />

      <MateriaModal
        visivel={modalNovaMateria}
        materiaInicial={null}
        onFechar={fecharNovaMateria}
        onSalvar={salvarNovaMateriaNoSlot}
      />
    </View>
  );
}