import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import ErrorOverlay from '../components/ErrorOverlay';
import FaltaItem from '../components/FaltaItem';
import LoadingOverlay from '../components/LoadingOverlay';
import { useFaltas } from '../store/FaltasContext';

export default function ListaFaltasScreen({ navigation }) {
  const { faltas, carregando, erro, carregarFaltas } = useFaltas();

  if (carregando) {
    return <LoadingOverlay mensagem="Buscando faltas no Firebase..." />;
  }

  if (erro) {
    return <ErrorOverlay mensagem={erro} aoTentarNovamente={carregarFaltas} />;
  }

  function abrirEdicao(faltaId) {
    navigation.navigate('GerenciarFalta', { faltaId });
  }

  return (
    <View style={styles.tela}>
      <FlatList
        data={faltas}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <FaltaItem item={item} aoPressionar={abrirEdicao} />
        )}
        ListEmptyComponent={
          <View style={styles.vazio}>
            <Text style={styles.textoVazio}>
              Nenhuma falta registrada ainda.
            </Text>
          </View>
        }
      />

      <Pressable
        style={styles.botaoFlutuante}
        onPress={() => navigation.navigate('GerenciarFalta')}
      >
        <Text style={styles.textoBotao}>+ Nova falta</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#f6f8fa',
  },
  lista: {
    padding: 16,
    paddingBottom: 80,
  },
  vazio: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  textoVazio: {
    fontSize: 15,
    color: '#57606a',
  },
  botaoFlutuante: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: '#1f6feb',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 24,
    elevation: 3,
  },
  textoBotao: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
});

