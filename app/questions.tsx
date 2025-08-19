import { router } from "expo-router";
import { useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { questoes } from "../assets/mockups/questoes";

const styles = StyleSheet.create({
    conteiner: {
        flex: 1,
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fd9",
        gap: 40
    },
    list: {
        width: "100%",
        height: "50%",
        maxHeight: 300,
    },
    titulo: {
        width: "80%",
        textAlign: "center",
        fontWeight: "bold",
        fontSize: 20
    },
    botao: {
        alignSelf: "center",
        flex: 1,
        alignItems: "center",
        backgroundColor: "#860",
        padding: 10,
        borderRadius: 10,
        width: "50%",
        margin: 10
    },
    texto: {
        fontSize: 16,
        color: "#fff",
        fontWeight: "bold",
    },
});

export default function Index() {

    const [indice, setIndice] = useState(0);
    const [acertos, setAcertos] = useState(0);

    function resposta(alternativa: number) {
        const acertou = alternativa + 1 == questoes[indice].certa;
        const novoAcertos = acertou ? acertos + 1 : acertos;
        if (acertou) {
            setAcertos(novoAcertos);
        }
        if (indice < questoes.length - 1) {
            setIndice(indice + 1);
        } else {
            router.replace(`/results?acertos=${novoAcertos}&total=${questoes.length}`);
        }
    }

    return (
        <View style={styles.conteiner}>
            <Text style={styles.titulo}>Questão {indice + 1}</Text>
            <Text style={styles.titulo}>{questoes[indice].pergunta}</Text>
            <FlatList
                style={styles.list}
                data={questoes[indice].respostas}
                renderItem={({ item, index }) => (
                    <TouchableOpacity
                        style={styles.botao}
                        onPress={() => resposta(index)} >
                        <Text style={styles.texto}>{item}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}
