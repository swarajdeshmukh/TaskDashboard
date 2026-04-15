import { useState } from "react";
import { usePatients } from "@/hooks/usePatients";
import Navbar from "@/components/Navbar";
import PatientsList from "@/components/PatientsList";
import DiagnosisHistory from "@/components/DiagnosisHistory";
import DiagnosticList from "@/components/DiagnosticList";
import PatientProfile from "@/components/PatientProfile";
import LabResults from "@/components/LabResults";

const Index = () => {
  const { data: patients, isLoading, error } = usePatients();
  const [selectedName, setSelectedName] = useState("Jessica Taylor");

  const selected = patients?.find((p) => p.name === selectedName) || patients?.[0];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (error || !patients || !selected) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-destructive font-bold">Failed to load patient data.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="p-3 md:p-6 grid grid-cols-1 lg:grid-cols-[280px_1fr_320px] gap-4 md:gap-6">
        <div className="order-1 lg:order-none">
          <PatientsList patients={patients} selected={selectedName} onSelect={setSelectedName} />
        </div>
        <div className="space-y-4 md:space-y-6 order-2 lg:order-none">
          <DiagnosisHistory history={selected.diagnosis_history} />
          <DiagnosticList items={selected.diagnostic_list} />
        </div>
        <div className="space-y-4 md:space-y-6 order-3 lg:order-none">
          <PatientProfile patient={selected} />
          <LabResults results={selected.lab_results} />
        </div>
      </div>
    </div>
  );
};

export default Index;
