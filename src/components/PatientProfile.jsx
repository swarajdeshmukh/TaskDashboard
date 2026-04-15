import { Calendar, Users, Phone, PhoneCall, Shield } from "lucide-react";

const PatientProfile = ({ patient }) => {
  return (
    <div className="bg-card rounded-2xl p-4 md:p-5 text-center">
      <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden mx-auto mb-4">
        <img src={patient.profile_picture} alt={patient.name} className="w-full h-full object-cover" />
      </div>
      <h2 className="text-xl md:text-2xl font-extrabold text-foreground mb-5">{patient.name}</h2>

      <div className="space-y-4 text-left">
        <ProfileRow icon={<Calendar className="w-5 h-5" />} label="Date Of Birth" value={patient.date_of_birth} />
        <ProfileRow icon={<Users className="w-5 h-5" />} label="Gender" value={patient.gender} />
        <ProfileRow icon={<Phone className="w-5 h-5" />} label="Contact Info." value={patient.phone_number} />
        <ProfileRow icon={<PhoneCall className="w-5 h-5" />} label="Emergency Contacts" value={patient.emergency_contact} />
        <ProfileRow icon={<Shield className="w-5 h-5" />} label="Insurance Provider" value={patient.insurance_type} />
      </div>

      <button className="mt-5 bg-primary text-primary-foreground font-bold py-2.5 px-6 rounded-full text-sm hover:opacity-90 transition-opacity w-full sm:w-auto">
        Show All Information
      </button>
    </div>
  );
};

const ProfileRow = ({ icon, label, value }) => (
  <div className="flex items-start gap-3">
    <div className="text-foreground mt-0.5 flex-shrink-0">{icon}</div>
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-bold text-foreground">{value}</p>
    </div>
  </div>
);

export default PatientProfile;
