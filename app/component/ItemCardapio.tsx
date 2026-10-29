import { View, Text, StyleSheet } from "react-native";

type ItemCardapioProps = {
  emoji: string;
  nome: string;
  preco: number | string;
  disponivel: boolean;
};

export default function ItemCardapio(props: ItemCardapioProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.emoji}>{props.emoji}</Text>
      <View style={styles.info}>
        <Text style={styles.nome}>{props.nome}</Text>
        <Text style={styles.preco}>R$ {props.preco}</Text>
        <Text style={styles.status}>
          {props.disponivel ? "✅ Disponível" : "❌ Esgotado"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0d1520",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#1e293b",
    gap: 10,
  },
  emoji: {
    fontSize: 32,
  },
  info: {
    flex: 1,
  },
  nome: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#ffffff",
  },
  preco: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#22c55e",
    marginTop: 2,
  },
  status: {
    fontSize: 10,
    color: "#94a3b8",
    marginTop: 4,
  },
});