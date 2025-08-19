import { router } from "expo-router";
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
    return (
        <View
            style={styles.conteiner}
        >
            <Text style={styles.titulo}>Bem vindo ao Quiz de Matemática</Text>
            <TouchableOpacity
                style={styles.botao}
                onPress={() => { router.push('/questions') }} >
                <Text style={styles.texto}>Iniciar</Text>
            </TouchableOpacity>
        </View>
    );
}
