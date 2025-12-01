import React from "react";
import { SafeAreaView, StatusBar, StyleSheet } from "react-native";
import { useVehiculoForm } from "./state/useVehiculoForm";
import { VehiculoUnoScreen } from "./screen/VehiculoUnoScreen";
import { VehiculoDosScreen } from "./screen/VehiculoDosScreen";

export default function App() {
  const {
    step,
    form,
    vehiculos,
    updateField,
    goToStep,
    registrarVehiculo,
    restartForm,
  } = useVehiculoForm();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      {step === 1 && (
        <VehiculoUnoScreen
          form={form}
          updateField={updateField}
          goToStep={goToStep as any}
        />
      )}

      {step === 2 && (
        <VehiculoDosScreen
          form={form}
          updateField={updateField}
          goBack={() => goToStep(1)}
          goToStep={goToStep as any}
        />
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f7f7f7",
  },
});
