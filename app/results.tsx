import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const styles = StyleSheet.create({
    conteiner: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fd9",
        gap: 40
    },
    titulo: {
        width: "30%",
        textAlign: "center",
        fontWeight: "bold",
        fontSize: 20
    },
    texto: {
        fontSize: 16,
        color: "#fff",
        fontWeight: "bold",
    },
    botao: {
        backgroundColor: "#860",
        padding: 10,
        borderRadius: 10,
    }
});

export default function Index() {
    const { acertos, total } = useLocalSearchParams();
    return (
        <View
            style={styles.conteiner}
        >
            <Text style={styles.titulo}>Parabéns</Text>
            <Text style={styles.titulo}>Você acertou {acertos} de {total} questões</Text>
            <TouchableOpacity
                style={styles.botao}
                onPress={() => { router.dismissAll() }} >
                <Text style={styles.texto}>Responder novamente</Text>
            </TouchableOpacity>
        </View>
    );
}
