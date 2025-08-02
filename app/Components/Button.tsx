import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import Colors from "../Data/Colors";

type ButtonProps = {
  title: string;
  onPress: () => void;
  loading?: boolean;
};

export default function Button({ title, onPress, loading }: ButtonProps) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      {loading ? (
     <ActivityIndicator size={'small'} />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: Colors.textLight,
    fontSize: 16,
    fontWeight: "900",
  },
  disabledButton: {
    backgroundColor: "#2C2C2C",
    opacity: 0.6,
  },
});
