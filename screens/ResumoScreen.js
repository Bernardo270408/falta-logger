import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import ErrorOverlay from '../components/ErrorOverlay';
import LoadingOverlay from '../components/LoadingOverlay';
import { AREAS_CONHECIMENTO } from '../data/areas';
import { useFaltas } from '../store/FaltasContext';

export default function ResumoScreen({ navigation }) {
  const {
    faltas,
    limiteAnualAulas,
    faltasPreRegistro,
    carregando,
    erro,
    carregarFaltas,
  } = useFaltas();

  if (carregando) {
    return <LoadingOverlay mensagem="Carregando resumo das faltas..." />;
  }

  if (erro) {
    return <ErrorOverlay mensagem={erro} aoTentarNovamente={carregarFaltas} />;
  }

  const faltasRegistradas = faltas.reduce((soma, item) => soma + item.aulas, 0);
  const totalFaltas = faltasPreRegistro + faltasRegistradas;
  const saldoRestante = limiteAnualAulas - totalFaltas;

  const totalPorArea = AREAS_CONHECIMENTO.map((area) => {
    const aulas = faltas
      .filter((item) => item.area === area)
      .reduce((soma, item) => soma + item.aulas, 0);
    return { area, aulas };
  });

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.conteudo}>
      <View style={styles.cartao}>
        <Text style={styles.subtitulo}>Saldo geral de faltas</Text>
        <Text style={styles.destaque}>{saldoRestante} aulas restantes</Text>
        <Text style={styles.detalhe}>
          Limite anual considerado: {limiteAnualAulas} aulas
        </Text>

        <View style={styles.linhaResumo}>
          <View style={styles.blocoNumero}>
            <Text style={styles.numero}>{faltasPreRegistro}</Text>
            <Text style={styles.rotulo}>Pré-registro</Text>
          </View>
          <View style={styles.blocoNumero}>
            <Text style={styles.numero}>{faltasRegistradas}</Text>
            <Text style={styles.rotulo}>No app</Text>
          </View>
          <View style={styles.blocoNumero}>
            <Text style={styles.numero}>{totalFaltas}</Text>
            <Text style={styles.rotulo}>Total</Text>
          </View>
        </View>
      </View>

      <View style={styles.cartao}>
        <Text style={styles.subtitulo}>Faltas por área de conhecimento</Text>
        {totalPorArea.map((item) => (
          <View key={item.area} style={styles.linhaArea}>
            <Text style={styles.nomeArea}>{item.area}</Text>
            <Text style={styles.valorArea}>{item.aulas} aula(s)</Text>
          </View>
        ))}
      </View>

      <Pressable
        style={styles.botaoPrincipal}
        onPress={() => navigation.navigate('GerenciarFalta')}
      >
        <Text style={styles.textoBotao}>+ Registrar falta</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#f6f8fa',
  },
  conteudo: {
    padding: 16,
  },
  cartao: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#d0d7de',
  },
  subtitulo: {
    fontSize: 15,
    fontWeight: '700',
    color: '#24292f',
    marginBottom: 8,
  },
  destaque: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f6feb',
    marginBottom: 4,
  },
  detalhe: {
    fontSize: 13,
    color: '#57606a',
    marginBottom: 14,
  },
  linhaResumo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#eaeef2',
    paddingTop: 12,
  },
  blocoNumero: {
    alignItems: 'center',
    flex: 1,
  },
  numero: {
    fontSize: 18,
    fontWeight: '700',
    color: '#24292f',
  },
  rotulo: {
    fontSize: 12,
    color: '#57606a',
    marginTop: 2,
  },
  linhaArea: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f2f5',
  },
  nomeArea: {
    fontSize: 14,
    color: '#24292f',
  },
  valorArea: {
    fontSize: 14,
    fontWeight: '600',
    color: '#57606a',
  },
  botaoPrincipal: {
    backgroundColor: '#1f6feb',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});

