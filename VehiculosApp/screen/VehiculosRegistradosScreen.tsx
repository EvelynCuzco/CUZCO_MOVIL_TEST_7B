import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { Vehiculo } from "../models/vehiculo";
import { FormButton } from "../components/FormButton";

interface Props {
  vehicles: Vehiculo[];
  onRegisterAnother: () => void;
}

export const VehiculosRegistradosScreen: React.FC<Props> = ({
  vehicles,
  onRegisterAnother,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registro de un vehículo</Text>
      <Text style={styles.subtitle}>Vehículos registrados</Text>

      <View style={styles.tableHeader}>
        <Text style={styles.headerCol}>Placa</Text>
        <Text style={styles.headerCol}>Dueño</Text>
        <Text style={styles.headerCol}>Marca</Text>
        <Text style={styles.headerCol}>Modelo</Text>
      </View>

      <FlatList
        data={vehicles}
        keyExtractor={(item) => item.placa}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.col}>{item.placa}</Text>
            <Text style={styles.col}>{item.dueno}</Text>
            <Text style={styles.col}>{item.marca}</Text>
            <Text style={styles.col}>{item.modelo}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ marginTop: 16 }}>No hay vehículos registrados aún.</Text>
        }
      />

      <FormButton title="Registrar otro" onPress={onRegisterAnother} />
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
  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#ccc",
    paddingBottom: 4,
    marginBottom: 4,
  },
  headerCol: { 
    flex: 1, 
    fontWeight: "bold", 
    fontSize: 13 
},
  row: { 
    flexDirection: "row", 
    marginBottom: 2 
},
  col: { 
    flex: 1, 
    fontSize: 13 
},
});
