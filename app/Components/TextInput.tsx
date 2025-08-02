import { Dimensions, Platform, StyleSheet, TextInput, View } from "react-native";
import React from "react";
import Colors from "../Data/Colors";

type TextInputProps = {
  label: string;
  onChange: (text: string) => void;
  password?: boolean;
};

const width = Dimensions.get('screen').width

export default function TextInputField({
  label,
  onChange,
  password = false,
}: TextInputProps) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={label}
        placeholderTextColor={Colors.textMuted}
        onChangeText={onChange}
        secureTextEntry={password}
        autoCapitalize='none'
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  input: {
    backgroundColor: Colors.backgroundDark,
    borderColor: 'white',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: Colors.textLight,
    fontSize: 16,
    width : width-60
  },
});
