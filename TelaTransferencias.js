import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function TelaTransferencias() {
  const [cliente, setCliente] = useState("");
  const [dataRecibo, setDataRecibo] = useState("");
  const [placa, setPlaca] = useState("");
  const [ano, setAno] = useState("");
  const [modelo, setModelo] = useState("");
  const [statusTransf, setStatusTransf] = useState("");
  const [statusPag, setStatusPag] = useState("");

  const cadastrarTransferencia = () => {
    console.log("Transferência cadastrada:", {
      cliente,
      dataRecibo,
      placa,
      ano,
      modelo,
      statusTransf,
      statusPag,
    });
    setCliente("");
    setDataRecibo("");
    setPlaca("");
    setAno("");
    setModelo("");
    setStatusTransf("");
    setStatusPag("");
  };

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>Cadastro de Transferência</Text>

      <Text>Cliente</Text>
      <TextInput
        style={estilos.input}
        value={cliente}
        onChangeText={setCliente}
        placeholder="Digite o nome do cliente"
      />

      <Text>Data do Recibo</Text>
      <TextInput
        style={estilos.input}
        value={dataRecibo}
        onChangeText={setDataRecibo}
        placeholder="dd/mm/aaaa"
      />

      <Text>Placa do Veículo</Text>
      <TextInput
        style={estilos.input}
        value={placa}
        onChangeText={setPlaca}
        placeholder="ABC-1234"
      />

      <Text>Ano</Text>
      <TextInput
        style={estilos.input}
        value={ano}
        onChangeText={setAno}
        placeholder="2020"
      />

      <Text>Modelo</Text>
      <TextInput
        style={estilos.input}
        value={modelo}
        onChangeText={setModelo}
        placeholder="Civic, Corolla, etc."
      />

      <Text>Status da Transferência</Text>
      <TextInput
        style={estilos.input}
        value={statusTransf}
        onChangeText={setStatusTransf}
        placeholder="Em andamento, Concluída..."
      />

      <Text>Status do Pagamento</Text>
      <TextInput
        style={estilos.input}
        value={statusPag}
        onChangeText={setStatusPag}
        placeholder="Pago, Pendente..."
      />

      <Button title="Cadastrar Transferência" onPress={cadastrarTransferencia} />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});
