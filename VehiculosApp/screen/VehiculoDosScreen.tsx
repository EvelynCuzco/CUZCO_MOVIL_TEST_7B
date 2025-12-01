import React from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { Vehiculo } from "../models/vehiculo";
import { FormInput } from "../components/FormInput";
import { FormButton } from "../components/FormButton";

interface Props {
  form: Vehiculo;
  updateField: (field: keyof Vehiculo, value: string) => void;
  goBack: () => void;
  goToStep: (step: 3) => void;
}

export const VehiculoDosScreen: React.FC<Props> = ({
  form,
  updateField,
  goBack,
  goToStep,
}) => {
  const handleContinue = () => {
    if (
      !form.placa.trim() ||
      !form.dueno.trim() ||
      !form.anio.trim() ||
      !form.gasolina.trim()
    ) {
      Alert.alert("Error", "Todos los campos son obligatorios");
      return;
    }
    goToStep(3);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registro de un vehículo</Text>
      <Text style={styles.subtitle}>Paso 2 de 3</Text>

      <Text style={styles.sectionTitle}>Detalle del vehículo</Text>

      <FormInput
        label="Placa"
        value={form.placa}
        onChangeText={(text) => updateField("placa", text)}
      />

      <FormInput
        label="Nombre del dueño"
        value={form.dueno}
        onChangeText={(text) => updateField("dueno", text)}
      />

      <FormInput
        label="Año"
        value={form.anio}
        keyboardType="numeric"
        onChangeText={(text) => updateField("anio", text)}
      />

      <FormInput
        label="Tipo de gasolina"
        value={form.gasolina}
        onChangeText={(text) => updateField("gasolina", text)}
      />

      <View style={styles.buttonRow}>
        <FormButton title="Regresar" variant="secondary" onPress={goBack} />
        <FormButton title="Continuar" onPress={handleContinue} />
      </View>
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
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 8,
  },
});
