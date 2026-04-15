import { Download } from "lucide-react";

const LabResults = ({ results }) => {
  return (
    <div className="bg-card rounded-2xl p-4 md:p-5">
      <h2 className="text-xl md:text-2xl font-extrabold text-foreground mb-4">Lab Results</h2>
      <div className="space-y-0.5">
        {results.map((r) => (
          <div key={r} className="flex items-center justify-between py-3 px-3 rounded-lg hover:bg-muted transition-colors cursor-pointer">
            <span className="text-sm text-foreground">{r}</span>
            <Download className="w-4 h-4 text-foreground flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LabResults;
