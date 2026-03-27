import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { produtos } from '../(tabs)/index';
import { useCart } from '../../context/CartContext';

export default function ProdutoDetalhe() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addToCart, total, cart } = useCart();
  const router = useRouter();

  // useLocalSearchParams: lê o [id] da rota dinâmica
  const produto = produtos.find((p) => p.id === id);

  if (!produto) {
    return (
      <View style={styles.container}>
        <Text style={styles.erro}>Produto não encontrado.</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.voltar}>← Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const itemNoCarrinho = cart.find((item) => item.id === produto.id);

  function handleAddToCart() {
      if (!produto) return;
      addToCart(produto);
      Alert.alert('✅ Adicionado!', `${produto.nome} foi adicionado ao carrinho.`);
  }

  return (
    <View style={styles.container}>
      {/* Badge de quantidade já no carrinho */}
      {itemNoCarrinho && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {itemNoCarrinho.quantidade}x no carrinho
          </Text>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.emoji}>📦</Text>
        <Text style={styles.nome}>{produto.nome}</Text>
        <Text style={styles.id}>ID: {produto.id}</Text>
        <Text style={styles.preco}>
  R$ {produto.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
</Text>

{/* Adiciona isso aqui ↓ */}
<View style={styles.divider} />
<Text style={styles.descricaoTitulo}>Sobre o produto</Text>
<Text style={styles.descricao}>{produto.descricao}</Text>
      </View>

      <TouchableOpacity style={styles.botao} onPress={handleAddToCart}>
        <Text style={styles.botaoTexto}>🛒 Adicionar ao Carrinho</Text>
      </TouchableOpacity>

      <View style={styles.totalBox}>
        <Text style={styles.totalLabel}>Total acumulado no carrinho</Text>
        <Text style={styles.totalValor}>
          R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </Text>
      </View>

      <TouchableOpacity onPress={() => router.back()} style={styles.voltarBtn}>
        <Text style={styles.voltar}>← Voltar para a lista</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1a',
    padding: 24,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#2a2a4a',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 16,
  },
  badgeText: {
    color: '#7c6bff',
    fontSize: 13,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#1a1a2e',
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#2a2a4a',
  },
  emoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  nome: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#e0e0ff',
    marginBottom: 6,
  },
  id: {
    fontSize: 13,
    color: '#555577',
    marginBottom: 10,
  },
  preco: {
    fontSize: 22,
    color: '#7c6bff',
    fontWeight: '700',
  },
  botao: {
    backgroundColor: '#7c6bff',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 20,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  totalBox: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2a2a4a',
    marginBottom: 24,
  },
  totalLabel: {
    color: '#888aaa',
    fontSize: 13,
  },
  totalValor: {
    color: '#7c6bff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  voltarBtn: {
    alignItems: 'center',
  },
  voltar: {
    color: '#7c6bff',
    fontSize: 15,
  },
  erro: {
    color: '#ff6b6b',
    fontSize: 18,
    marginBottom: 16,
  },
  divider: {
  width: '100%',
  height: 1,
  backgroundColor: '#2a2a4a',
  marginVertical: 16,
  },
  descricaoTitulo: {
    fontSize: 13,
    color: '#555577',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  descricao: {
    fontSize: 15,
    color: '#aaaacc',
    lineHeight: 22,
    textAlign: 'center',
  },
});
