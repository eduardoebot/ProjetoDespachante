import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function TelaClientes() {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");

  const cadastrarCliente = () => {
    console.log("Cliente cadastrado:", { nome, cpf, telefone });
    setNome("");
    setCpf("");
    setTelefone("");
  };

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>Cadastro de Cliente</Text>

      <Text>Nome Completo</Text>
      <TextInput
        style={estilos.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Digite o nome completo"
      />

      <Text>CPF</Text>
      <TextInput
        style={estilos.input}
        value={cpf}
        onChangeText={setCpf}
        placeholder="000.000.000-00"
      />

      <Text>Telefone</Text>
      <TextInput
        style={estilos.input}
        value={telefone}
        onChangeText={setTelefone}
        placeholder="(00) 00000-0000"
      />

      <Button title="Cadastrar Cliente" onPress={cadastrarCliente} />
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
