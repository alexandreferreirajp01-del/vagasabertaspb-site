import Link from "next/link";
import type { Job } from "@/lib/jobs";

// Mapa didático sem dependência externa: projeta latitude/longitude dos
// anúncios numa caixa (Brasil/Nordeste) e desenha um pino por cidade,
// ligando para a lista filtrada daquela cidade.
export default function MapJobs({ jobs }: { jobs: Job[] }) {
  const byCity = new Map<string, { city: string; state: string; lat: number; lng: number; count: number }>();
  for (const j of jobs) {
    const key = `${j.city}/${j.state}`;
    const cur = byCity.get(key);
    if (cur) cur.count += 1;
    else byCity.set(key, { city: j.city, state: j.state, lat: j.lat, lng: j.lng, count: 1 });
  }
  const points = [...byCity.values()];
  // Caixa de projeção: Brasil inteiro, com margem.
  const LAT_MAX = 6, LAT_MIN = -34, LNG_MIN = -74, LNG_MAX = -34;
  const pos = (lat: number, lng: number) => ({
    left: `${Math.min(96, Math.max(4, ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * 100))}%`,
    top: `${Math.min(92, Math.max(8, ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * 100))}%`,
  });
  return (
    <section className="map-wrap" aria-label="Mapa de localização das vagas">
      <h2>Mapa das vagas</h2>
      <div className="map-box">
        {points.map((p) => (
          <Link
            key={`${p.city}/${p.state}`}
            className="map-pin"
            style={pos(p.lat, p.lng)}
            href={`/vagas?cidade=${encodeURIComponent(p.city)}`}
            title={`${p.count} oportunidade(s) em ${p.city}/${p.state}`}
          >
            <span className="dot" />
            <span className="pin-label">
              {p.city}/{p.state} ({p.count})
            </span>
          </Link>
        ))}
      </div>
      <p className="map-legend">
        Cada pino mostra quantas oportunidades há na cidade. Toque no pino para
        ver a lista filtrada. Vagas remotas aparecem como “Remoto (Brasil)”.
      </p>
    </section>
  );
}
