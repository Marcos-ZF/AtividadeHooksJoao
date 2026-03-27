import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../context/CartContext';

export const produtos = [
  { 
    id: '1', 
    nome: 'Notebook', 
    preco: 3890,
    descricao: 'Notebook potente com processador Intel i7, 16GB RAM e SSD 512GB. Ideal para trabalho e estudos.'
  },
  { 
    id: '2', 
    nome: 'Mouse', 
    preco: 180,
    descricao: 'Mouse sem fio ergonômico com autonomia de 12 meses. Conexão USB receiver plug-and-play.'
  },
  { 
    id: '3', 
    nome: 'Teclado', 
    preco: 240,
    descricao: 'Teclado mecânico compacto com switches silenciosos. Layout ABNT2 e retroiluminação RGB.'
  },
];

export default function Index() {
  const router = useRouter();
  const { cart, total, renderCount } = useCart();

  const totalItens = cart.reduce((acc, item) => acc + item.quantidade, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛍️ Loja</Text>

      {/* Indicador de renders via useRef */}
      <Text style={styles.renderInfo}>
        Renders do contexto: {renderCount.current}
      </Text>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/produto/${item.id}`)}
          >
            <Text style={styles.nomeProduto}>{item.nome}</Text>
            <Text style={styles.precoProduto}>
              R$ {item.preco.toLocaleString('pt-BR')}
            </Text>
            <Text style={styles.verDetalhes}>Ver detalhes →</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: 24 }}
      />

      {/* Carrinho resumido */}
      <View style={styles.cartBar}>
        <Text style={styles.cartText}>
          🛒 {totalItens} {totalItens === 1 ? 'item' : 'itens'}
        </Text>
        <Text style={styles.cartTotal}>
          Total: R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1a',
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e0e0ff',
    marginBottom: 4,
  },
  renderInfo: {
    fontSize: 11,
    color: '#555577',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#7c6bff',
  },
  nomeProduto: {
    fontSize: 18,
    fontWeight: '600',
    color: '#e0e0ff',
  },
  precoProduto: {
    fontSize: 15,
    color: '#7c6bff',
    marginTop: 4,
  },
  verDetalhes: {
    fontSize: 13,
    color: '#888aaa',
    marginTop: 8,
  },
  cartBar: {
    backgroundColor: '#1a1a2e',
    borderTopWidth: 1,
    borderTopColor: '#2a2a4a',
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cartText: {
    color: '#aaaacc',
    fontSize: 14,
  },
  cartTotal: {
    color: '#7c6bff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
