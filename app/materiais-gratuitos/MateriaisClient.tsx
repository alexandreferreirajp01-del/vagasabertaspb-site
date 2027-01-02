"use client";
import { useMemo, useState } from "react";
import { MATERIAIS, CATEGORIAS_MATERIAIS } from "@/lib/materiais";

export default function MateriaisClient() {
  const [q, setQ] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const itens = useMemo(() => {
    const termo = q.trim().toLowerCase();
    return MATERIAIS.filter(
      (m) =>
        (categoria === "Todas" || m.categoria === categoria) &&
        (!termo ||
          `${m.titulo} ${m.descricao} ${m.fonte} ${m.regiao} ${m.categoria}`
            .toLowerCase()
            .includes(termo))
    );
  }, [q, categoria]);

  return (
    <>
      <div className="filters">
        <h2>Buscar material gratuito</h2>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar edital, apostila, curso, simulado..."
          aria-label="Buscar material gratuito"
          style={{ width: "100%", padding: 12, borderRadius: 10, marginBottom: 12 }}
        />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {["Todas", ...CATEGORIAS_MATERIAIS].map((c) => (
            <button
              key={c}
              onClick={() => setCategoria(c)}
              aria-pressed={categoria === c}
              style={{
                padding: "8px 14px",
                borderRadius: 999,
                border: "1px solid var(--border)",
                background: categoria === c ? "var(--navy)" : "transparent",
                color: categoria === c ? "#fff" : "inherit",
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {itens.length === 0 ? (
        <p className="center muted">
          Nenhum material nesta categoria ainda. Novos editais, apostilas, e-books,
          videoaulas, simulados e cursos gratuitos entram aqui depois de conferidos
          na fonte oficial.
        </p>
      ) : (
        itens.map((m) => (
          <article key={m.id} className="job-card">
            <p className="muted" style={{ margin: 0 }}>
              {m.categoria} · {m.regiao} · {m.tipoAcesso}
            </p>
            <h3>{m.titulo}</h3>
            <p>{m.descricao}</p>
            <p>
              <strong>Fonte:</strong> {m.fonte}
            </p>
            <p>
              <a
                href={m.url}
                {...(m.url.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {m.tipoAcesso === "Download oficial"
                  ? "Baixar gratuitamente na fonte oficial"
                  : m.tipoAcesso === "Download gratuito"
                    ? "Baixar PDF gratuito"
                    : "Acessar gratuitamente"}
              </a>
            </p>
          </article>
        ))
      )}
    </>
  );
}
