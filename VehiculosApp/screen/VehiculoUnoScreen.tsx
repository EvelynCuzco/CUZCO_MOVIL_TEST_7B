import React from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { Vehiculo } from "../models/vehiculo";
import { FormInput } from "../components/FormInput";
import { FormButton } from "../components/FormButton";

interface Props {
  form: Vehiculo;
  updateField: (field: keyof Vehiculo, value: string) => void;
  goToStep: (step: 2) => void;
}

export const VehiculoUnoScreen: React.FC<Props> = ({
  form,
  updateField,
  goToStep,
}) => {
  const handleContinue = () => {
    if (!form.marca.trim() || !form.modelo.trim()) {
      Alert.alert("Error", "Debes llenar marca y modelo");
      return;
    }
    goToStep(2);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registro de un vehículo</Text>
      <Text style={styles.subtitle}>Paso 1 de 3</Text>

      <Text style={styles.sectionTitle}>Datos del vehículo</Text>

      <FormInput
        label="Marca"
        value={form.marca}
        onChangeText={(text) => updateField("marca", text)}
      />

      <FormInput
        label="Modelo"
        value={form.modelo}
        onChangeText={(text) => updateField("modelo", text)}
      />

      <FormButton title="Continuar" onPress={handleContinue} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 24 
  },
  title: { 
    fontSize: 22, 
    fontWeight: "bold", 
    marginBottom: 4 
  },
  subtitle: { 
    marginBottom: 16 
  },
  sectionTitle: { 
    fontSize: 16, 
    marginBottom: 12, 
    fontWeight: "600" 
  },
});
