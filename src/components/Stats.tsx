import { STATS } from "../config";

export function Stats() {
  return (
    <div className="stats" role="group" aria-label="Company facts">
      {STATS.map((stat) => (
        <div className="stat" key={stat.label}>
          <b>{stat.value}{stat.suffix}</b>
          <span>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
