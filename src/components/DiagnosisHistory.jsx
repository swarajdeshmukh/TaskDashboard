import { ChevronDown } from "lucide-react";
// import { ReactComponent as TestLogo } from "./assets/TestLogo.svg";
const monthShort = {
  January: "Jan", February: "Feb", March: "Mar", April: "Apr",
  May: "May", June: "Jun", July: "Jul", August: "Aug",
  September: "Sep", October: "Oct", November: "Nov", December: "Dec",
};

const DiagnosisHistory = ({ history }) => {
  const last6 = history.slice(0, 6).reverse();
  const latest = history[0];

  const systolicData = last6.map((e) => e.blood_pressure.systolic.value);
  const diastolicData = last6.map((e) => e.blood_pressure.diastolic.value);
  const labels = last6.map((e) => `${monthShort[e.month] || e.month.slice(0, 3)}, ${e.year}`);

  const allVals = [...systolicData, ...diastolicData];
  const minVal = Math.floor((Math.min(...allVals) - 10) / 20) * 20;
  const maxVal = Math.ceil((Math.max(...allVals) + 10) / 20) * 20;
  const range = maxVal - minVal;

  const toY = (v) => 180 - ((v - minVal) / range) * 160 - 10;

  const gridLines = [];
  for (let v = minVal; v <= maxVal; v += 20) gridLines.push(v);

  const chartW = 460;
  const spacing = chartW / (last6.length - 1 || 1);

  return (
    <div className="bg-card rounded-2xl p-4 md:p-5">
      <h2 className="text-xl md:text-2xl font-extrabold text-foreground mb-4">
        Diagnosis History
      </h2>

      <div className="bg-[#F4F0FE] rounded-xl p-4 md:p-5 mb-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base md:text-lg font-bold text-foreground">
            Blood Pressure
          </h3>
          <div className="flex items-center gap-1 text-sm text-foreground cursor-pointer">
            Last 6 months <ChevronDown className="w-4 h-4" />
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 md:gap-6">
          <div className="flex-1 overflow-x-auto">
            <svg
              viewBox={`-30 -5 ${chartW + 50} 210`}
              className="w-full min-w-[300px]"
              preserveAspectRatio="xMidYMid meet"
            >
              {gridLines.map((v) => {
                const y = toY(v);
                return (
                  <g key={v}>
                    <line
                      x1="0"
                      y1={y}
                      x2={chartW}
                      y2={y}
                      stroke="#E66FD2"
                      strokeWidth="0.5"
                      strokeDasharray="4"
                    />
                    <text
                      x="-8"
                      y={y + 3}
                      fill="hsl(var(--muted-foreground))"
                      fontSize="9"
                      textAnchor="end"
                    >
                      {v}
                    </text>
                  </g>
                );
              })}

              <defs>
                <linearGradient id="systolicGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="hsl(var(--accent))"
                    stopOpacity="0.15"
                  />
                  <stop
                    offset="100%"
                    stopColor="hsl(var(--accent))"
                    stopOpacity="0"
                  />
                </linearGradient>
                <linearGradient id="diastolicGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="hsl(var(--primary))"
                    stopOpacity="0.15"
                  />
                  <stop
                    offset="100%"
                    stopColor="hsl(var(--primary))"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>

              <path
                d={`M${systolicData.map((v, i) => `${i * spacing},${toY(v)}`).join(" L")} L${(systolicData.length - 1) * spacing},190 L0,190 Z`}
                fill="url(#systolicGrad)"
              />
              <polyline
                fill="none"
                stroke="hsl(var(--accent))"
                strokeWidth="2"
                strokeLinejoin="round"
                points={systolicData
                  .map((v, i) => `${i * spacing},${toY(v)}`)
                  .join(" ")}
              />
              {systolicData.map((v, i) => (
                <circle
                  key={`s-${i}`}
                  cx={i * spacing}
                  cy={toY(v)}
                  r="4"
                  fill="hsl(var(--accent))"
                  stroke="hsl(var(--card))"
                  strokeWidth="2"
                />
              ))}

              <path
                d={`M${diastolicData.map((v, i) => `${i * spacing},${toY(v)}`).join(" L")} L${(diastolicData.length - 1) * spacing},190 L0,190 Z`}
                fill="url(#diastolicGrad)"
              />
              <polyline
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                strokeLinejoin="round"
                points={diastolicData
                  .map((v, i) => `${i * spacing},${toY(v)}`)
                  .join(" ")}
              />
              {diastolicData.map((v, i) => (
                <circle
                  key={`d-${i}`}
                  cx={i * spacing}
                  cy={toY(v)}
                  r="4"
                  fill="hsl(var(--primary))"
                  stroke="hsl(var(--card))"
                  strokeWidth="2"
                />
              ))}

              {labels.map((m, i) => (
                <text
                  key={m}
                  x={i * spacing}
                  y={200}
                  fill="hsl(var(--muted-foreground))"
                  fontSize="8"
                  textAnchor="middle"
                >
                  {m}
                </text>
              ))}
            </svg>
          </div>

          <div className="w-full md:w-36 flex flex-row md:flex-col gap-4 flex-shrink-0">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-3 h-3 rounded-full bg-[#E66FD2]" />
                <span className="text-sm font-bold text-foreground">
                  Systolic
                </span>
              </div>
              <p className="text-xl md:text-2xl font-extrabold text-foreground">
                {latest?.blood_pressure.systolic.value}
              </p>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <span className="inline-block w-0 h-0 border-l-[4px] border-r-[4px] border-b-[5px] border-l-transparent border-r-transparent border-b-foreground" />
                {latest?.blood_pressure.systolic.levels}
              </p>
            </div>
            <div className="flex-1 border-t border-border pt-3 md:pt-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-3 h-3 rounded-full bg-[#8C6FE6]" />
                <span className="text-sm font-bold text-foreground">
                  Diastolic
                </span>
              </div>
              <p className="text-xl md:text-2xl font-extrabold text-foreground">
                {latest?.blood_pressure.diastolic.value}
              </p>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <span className="inline-block w-0 h-0 border-l-[4px] border-r-[4px] border-t-[5px] border-l-transparent border-r-transparent border-t-foreground" />
                {latest?.blood_pressure.diastolic.levels}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
        <VitalCard
          icon={
            <img
              src="/assets/respiratoryrate.svg"
              alt="respiratory icon"
              className="size-14 md:size-15"
            />
          }
          label="Respiratory Rate"
          value={`${latest?.respiratory_rate.value} bpm`}
          status={latest?.respiratory_rate.levels || ""}
          bgClass="bg-secondary"
        />
        <VitalCard
          icon={
            <img
              src="/assets/temperature.svg"
              alt="respiratory icon"
              className="size-14 md:size-15"
            />
          }
          label="Temperature"
          value={`${latest?.temperature.value}°F`}
          status={latest?.temperature.levels || ""}
          bgClass="bg-[hsl(0,100%,95%)]"
        />
        <VitalCard
          icon={
            <img
              src="/assets/HeartBPM.svg"
              alt="respiratory icon"
              className="size-14 md:size-15"
            />
          }
          label="Heart Rate"
          value={`${latest?.heart_rate.value} bpm`}
          status={latest?.heart_rate.levels || ""}
          bgClass="bg-[hsl(340,100%,95%)]"
        />
      </div>
    </div>
  );
};

const VitalCard = ({ icon, label, value, status, bgClass }) => (
  <div className={`${bgClass} rounded-xl p-4`}>
    <div className="text-3xl md:text-4xl mb-2">{icon}</div>
    <p className="text-sm text-foreground mb-1">{label}</p>
    <p className="text-xl md:text-2xl font-extrabold text-foreground mb-1">{value}</p>
    <p className="text-xs text-muted-foreground">{status}</p>
  </div>
);

export default DiagnosisHistory;
