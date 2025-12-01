import { useState } from "react";
import { Vehiculo } from "../models/vehiculo";

type Step = 1 | 2 | 3 | 4;

const emptyVehiculo: Vehiculo = {
  marca: "",
  modelo: "",
  placa: "",
  dueno: "",
  anio: "",
  gasolina: "",
};

export const useVehiculoForm = () => {
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<Vehiculo>(emptyVehiculo);
  const [vehiculos, setVehiculo] = useState<Vehiculo[]>([]);

  const updateField = (field: keyof Vehiculo, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const goToStep = (nextStep: Step) => {
    setStep(nextStep);
  };

  const registrarVehiculo = () => {
    setVehiculo((prev) => [...prev, form]);
    setStep(4);
  };

  const restartForm = () => {
    setForm(emptyVehiculo);
    setStep(1);
  };

  return {
    step,
    form,
    vehiculos,
    updateField,
    goToStep,
    registrarVehiculo,
    restartForm,
  };
};
