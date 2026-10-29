import { useRouter } from "expo-router";
import { ScrollView, Text, View, StyleSheet, Pressable } from "react-native";
import ItemCardapio from "./component/ItemCardapio";

export default function Cardapio() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      {/* Botão Voltar */}
      <Pressable style={styles.btnVoltar} onPress={() => router.back()}>
        <Text style={styles.btnVoltarTexto}>← Voltar para o Feed</Text>
      </Pressable>

      {/* Cabeçalho */}
      <View style={styles.header}>
        <Text style={styles.titulo}>🍔 Cardápio</Text>
        <Text style={styles.subtitulo}>Escolha o que mais combina com você!</Text>
      </View>

      {/* Seção Lanches */}
      <View style={[styles.secao, styles.secaoLanches]}>
        <Text style={styles.tituloSecao}>🍔 Lanches</Text>
        <View style={styles.grid}>
          <ItemCardapio
            emoji="🍔"
            nome="Hambúrguer"
            preco={15}
            disponivel={true}
          />
          <ItemCardapio
            emoji="🌭"
            nome="Cachorro-quente"
            preco={8}
            disponivel={true}
          />
        </View>
      </View>

      {/* Seção Bebidas */}
      <View style={[styles.secao, styles.secaoBebidas]}>
        <Text style={styles.tituloSecao}>🥤 Bebidas</Text>
        <View style={styles.grid}>
          <ItemCardapio
            emoji="🥤"
            nome="Refrigerante"
            preco={6}
            disponivel={true}
          />
          <ItemCardapio
            emoji="🧃"
            nome="Suco"
            preco={5}
            disponivel={false}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050b14",
    paddingHorizontal: 16,
    paddingTop: 48,
  },
  btnVoltar: {
    marginBottom: 16,
  },
  btnVoltarTexto: {
    color: "#38bdf8",
    fontSize: 14,
    fontWeight: "bold",
  },
  header: {
    marginBottom: 20,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#ffffff",
  },
  subtitulo: {
    fontSize: 14,
    color: "#94a3b8",
    marginTop: 4,
  },
  secao: {
    backgroundColor: "#08101a",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  secaoLanches: {
    borderColor: "#065f46",
  },
  secaoBebidas: {
    borderColor: "#1e3a8a",
  },
  tituloSecao: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 12,
  },
  grid: {
    flexDirection: "row",
    gap: 12,
  },
});