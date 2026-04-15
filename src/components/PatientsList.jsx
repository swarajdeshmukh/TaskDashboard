import { Search, MoreHorizontal } from "lucide-react";

const PatientsList = ({ patients, selected, onSelect }) => {
  return (
    <div className="bg-card rounded-2xl p-4 md:p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl md:text-2xl font-extrabold text-foreground">Patients</h2>
        <Search className="w-5 h-5 text-foreground cursor-pointer" />
      </div>
      <div className="space-y-0.5 overflow-y-auto max-h-[60vh] lg:max-h-[calc(100vh-200px)] pr-1 scrollbar-thin">
        {patients.map((patient) => (
          <div
            key={patient.name}
            onClick={() => onSelect(patient.name)}
            className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors ${
              patient.name === selected ? "bg-secondary" : "hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-muted overflow-hidden flex-shrink-0">
                <img src={patient.profile_picture} alt={patient.name} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">{patient.name}</p>
                <p className="text-xs text-muted-foreground">{patient.gender}, {patient.age}</p>
              </div>
            </div>
            <MoreHorizontal className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PatientsList;
