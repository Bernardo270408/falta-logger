import { Text, View } from 'react-native';
import SurfaceCard from '../ui/SurfaceCard';
import { styles } from '../../styles/HomeScreen.styles';

export default function ConsumoPorAreaCard({ listaAreas }) {
    return (
        <SurfaceCard>
            <Text style={[styles.secaoTitulo, styles.tituloComMargem]}>
                Consumo por Área
            </Text>

            {listaAreas.length === 0 ? (
                <Text style={styles.vazioTexto}>
                    Cadastre matérias para visualizar o consumo por área.
                </Text>
            ) : (
                <View style={styles.listaAreas}>
                    {listaAreas.map((item) => (
                        <View key={item.area} style={styles.areaItem}>
                            <View style={styles.areaCabecalho}>
                                <Text style={styles.areaNome} numberOfLines={1}>
                                    {item.area}
                                </Text>
                                <Text style={[styles.areaPct, { color: item.cor }]}>
                                    {item.percentual}%
                                </Text>
                            </View>
                            <View style={styles.barraTrilho}>
                                <View
                                    style={[
                                        styles.barraPreenchimento,
                                        {
                                            width: `${Math.min(item.percentual, 100)}%`,
                                            backgroundColor: item.cor,
                                        },
                                    ]}
                                />
                            </View>
                        </View>
                    ))}
                </View>
            )}
        </SurfaceCard>
    );
}