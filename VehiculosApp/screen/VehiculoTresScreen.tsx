import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Vehiculo } from "../models/vehiculo";
import { FormButton } from "../components/FormButton";

interface Props {
  form: Vehiculo;
  goBack: () => void;
  onRegister: () => void;
}

export const VehiculoTresScreen: React.FC<Props> = ({
  form,
  goBack,
  onRegister,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registro de un vehículo</Text>
      <Text style={styles.subtitle}>Paso 3 de 3</Text>

      <Text style={styles.sectionTitle}>Resumen de registro</Text>

      <Text style={styles.item}>Marca: {form.marca}</Text>
      <Text style={styles.item}>Modelo: {form.modelo}</Text>
      <Text style={styles.item}>Placa: {form.placa}</Text>
      <Text style={styles.item}>Nombre dueño: {form.dueno}</Text>
      <Text style={styles.item}>Año: {form.anio}</Text>
      <Text style={styles.item}>Tipo de gasolina: {form.gasolina}</Text>

      <View style={styles.buttonRow}>
        <FormButton title="Regresar" variant="secondary" onPress={goBack} />
        <FormButton title="Registrar" onPress={onRegister} />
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
  item: { 
    fontSize: 16, 
    marginBottom: 8 
},
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 16,
  },
});
