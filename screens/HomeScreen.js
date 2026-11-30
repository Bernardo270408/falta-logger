import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native';
import FaltasModal from '../components/faltas/FaltasModal';
import AulasHojeCard from '../components/home/AulasHojeCard';
import ConsumoPorAreaCard from '../components/home/ConsumoPorAreaCard';
import FrequenciaGeralCard from '../components/home/FrequenciaGeralCard';
import { styles } from '../styles/HomeScreen.styles';
import { useHomeResumo } from '../hooks/useHomeResumo';

export default function HomeScreen() {
  const navigation = useNavigation();
  const {
    hoje,
    nomeDiaHoje,
    dataFormatada,
    slotsHoje,
    temFaltaHoje,
    resumo,
    modalVisivel,
    abrirModalFaltas,
    fecharModalFaltas,
  } = useHomeResumo();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <AulasHojeCard
        nomeDiaHoje={nomeDiaHoje}
        dataFormatada={dataFormatada}
        slotsHoje={slotsHoje}
        temFaltaHoje={temFaltaHoje}
        onAbrirModal={abrirModalFaltas}
        onAbrirSemana={() => navigation.navigate('Semana')}
      />

      <FrequenciaGeralCard
        resumo={resumo}
        onAdicionarMateria={() => navigation.navigate('Materias')}
      />

      <ConsumoPorAreaCard listaAreas={resumo.listaAreas} />

      <FaltasModal
        visivel={modalVisivel}
        data={hoje}
        onFechar={fecharModalFaltas}
      />
    </ScrollView>
  );
}