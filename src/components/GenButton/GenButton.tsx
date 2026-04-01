import React, { useState } from "react";
import { View, Text, Pressable, TextInput } from "react-native";
import { styles } from "./GenButtonStyles";

import { InputPass } from "../InputPass/InputPass";
import generatePass from "../../services/passwordService";
import * as Clipboard from "expo-clipboard";

export function GenButton() {
  const [pass, setPass] = useState("");
  const [passwordLength, setPasswordLength] = useState("12"); // valor inicial

  function handleGeneratePassword() {
    // converte o valor do input para número
    const length = parseInt(passwordLength);

    if (isNaN(length) || length <= 0) {
      setPass("Informe um número válido!");
      return;
    }

    const token = generatePass(length); // enviar o tamanho desejado
    setPass(token);
  }

  function handleCopyButton() {
    Clipboard.setStringAsync(pass);
  }

  return (
    <View>
      <Text>Comprimento da senha:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={passwordLength}
        onChangeText={setPasswordLength} // atualiza o estado
        placeholder="Digite o tamanho da senha"
      />

      <InputPass pass={pass} />

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={handleGeneratePassword}
      >
        <Text style={styles.texto}>🔐 GERAR SENHA 🔐</Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={handleCopyButton}
      >
        <Text style={styles.texto}>🗒️ COPIAR 🗒️</Text>
      </Pressable>
    </View>
  );
}