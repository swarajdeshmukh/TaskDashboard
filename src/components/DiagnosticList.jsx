const DiagnosticList = ({ items }) => {
  return (
    <div className="bg-card rounded-2xl p-4 md:p-5 overflow-x-auto">
      <h2 className="text-xl md:text-2xl font-extrabold text-foreground mb-4">Diagnostic List</h2>
      <table className="w-full text-sm min-w-[400px]">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 font-bold text-foreground">Problem/Diagnosis</th>
            <th className="text-left py-3 font-bold text-foreground">Description</th>
            <th className="text-left py-3 font-bold text-foreground">Status</th>
          </tr>
        </thead>
        <tbody>
          {items.map((d) => (
            <tr key={d.name} className="border-b border-border last:border-0">
              <td className="py-3 text-foreground">{d.name}</td>
              <td className="py-3 text-muted-foreground">{d.description}</td>
              <td className="py-3 text-muted-foreground">{d.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DiagnosticList;
