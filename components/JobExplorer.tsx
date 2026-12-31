"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CATEGORIES, formatDeadline, isOpen, type Category, type Job } from "@/lib/jobs";
import MapJobs from "./MapJobs";
import { useFavorites } from "./JobActions";

function uniq(values: string[]): string[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b, "pt-BR"));
}

export default function JobExplorer({
  jobs,
  initialCategory = "",
  initialCity = "",
}: {
  jobs: Job[];
  initialCategory?: string;
  initialCity?: string;
}) {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState(initialCity);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [contract, setContract] = useState("");
  const [salary, setSalary] = useState("");
  const [deadline, setDeadline] = useState("");
  const [sort, setSort] = useState("recentes");
  const [onlyOpen, setOnlyOpen] = useState(true);
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [view, setView] = useState<"lista" | "mapa">("lista");
  const { favs, toggle } = useFavorites();

  const cities = useMemo(() => uniq(jobs.map((j) => j.city)), [jobs]);
  const companies = useMemo(() => uniq(jobs.map((j) => j.company)), [jobs]);
  const roles = useMemo(() => uniq(jobs.map((j) => j.role)), [jobs]);
  const contracts = useMemo(() => uniq(jobs.map((j) => j.contract)), [jobs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const in7 = Date.now() + 7 * 24 * 3600 * 1000;
    let list = jobs.filter((j) => {
      if (onlyOpen && !isOpen(j)) return false;
      if (onlyFavs && !favs.includes(j.slug)) return false;
      if (city && j.city !== city) return false;
      if (company && j.company !== company) return false;
      if (role && j.role !== role) return false;
      if (category && j.category !== category) return false;
      if (contract && j.contract !== contract) return false;
      if (salary === "informado" && !j.salary) return false;
      if (deadline === "7dias") {
        if (!j.deadline) return false;
        const t = new Date(j.deadline + "T23:59:59-03:00").getTime();
        if (t < Date.now() || t > in7) return false;
      }
      if (deadline === "sem-prazo" && j.deadline) return false;
      if (q) {
        const hay = `${j.title} ${j.company} ${j.city} ${j.state} ${j.role} ${j.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    list = [...list].sort((a, b) => {
      if (sort === "prazo") {
        const ta = a.deadline ? new Date(a.deadline).getTime() : Infinity;
        const tb = b.deadline ? new Date(b.deadline).getTime() : Infinity;
        return ta - tb;
      }
      if (sort === "az") return a.title.localeCompare(b.title, "pt-BR");
      return b.publishedAt.localeCompare(a.publishedAt);
    });
    return list;
  }, [jobs, query, city, company, role, category, contract, salary, deadline, sort, onlyOpen, onlyFavs, favs]);

  const clear = () => {
    setQuery(""); setCity(""); setCompany(""); setRole("");
    setCategory(""); setContract(""); setSalary(""); setDeadline("");
    setOnlyFavs(false);
  };

  return (
    <div>
      <section className="filters" aria-label="Filtros de vagas">
        <h2>Encontre sua vaga</h2>
        <p className="steps">
          Passo 1: digite o que procura. Passo 2: refine por cidade, empresa ou
          função. Passo 3: toque na vaga para ver os detalhes e se candidatar.
        </p>
        <div className="filter-grid">
          <div>
            <label htmlFor="f-busca">Buscar (cargo, empresa, palavra)</label>
            <input id="f-busca" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ex.: vendedor, camareira, Excel" />
          </div>
          <div>
            <label htmlFor="f-cidade">Cidade</label>
            <select id="f-cidade" value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="">Todas as cidades</option>
              {cities.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-empresa">Empresa</label>
            <select id="f-empresa" value={company} onChange={(e) => setCompany(e.target.value)}>
              <option value="">Todas as empresas</option>
              {companies.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-funcao">Função / área</label>
            <select id="f-funcao" value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="">Todas as funções</option>
              {roles.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-categoria">Categoria</label>
            <select id="f-categoria" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">Todas as categorias</option>
              {(Object.keys(CATEGORIES) as Category[]).map((c) => (
                <option key={c} value={c}>{CATEGORIES[c].label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-contrato">Tipo de contrato</label>
            <select id="f-contrato" value={contract} onChange={(e) => setContract(e.target.value)}>
              <option value="">Todos os contratos</option>
              {contracts.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-salario">Salário</label>
            <select id="f-salario" value={salary} onChange={(e) => setSalary(e.target.value)}>
              <option value="">Com ou sem salário informado</option>
              <option value="informado">Somente com remuneração informada</option>
            </select>
          </div>
          <div>
            <label htmlFor="f-prazo">Prazo</label>
            <select id="f-prazo" value={deadline} onChange={(e) => setDeadline(e.target.value)}>
              <option value="">Qualquer prazo</option>
              <option value="7dias">Fechando nos próximos 7 dias</option>
              <option value="sem-prazo">Sem prazo final informado</option>
            </select>
          </div>
          <div>
            <label htmlFor="f-ordem">Ordenar por</label>
            <select id="f-ordem" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="recentes">Mais recentes</option>
              <option value="prazo">Prazo mais próximo</option>
              <option value="az">Cargo de A a Z</option>
            </select>
          </div>
        </div>
        <div className="chips" aria-label="Atalhos rápidos">
          <button type="button" className={`chip${category === "joao-pessoa" ? " active" : ""}`} onClick={() => setCategory(category === "joao-pessoa" ? "" : "joao-pessoa")}>João Pessoa</button>
          <button type="button" className={`chip${category === "home-office" ? " active" : ""}`} onClick={() => setCategory(category === "home-office" ? "" : "home-office")}>Home office</button>
          <button type="button" className={`chip${deadline === "7dias" ? " active" : ""}`} onClick={() => setDeadline(deadline === "7dias" ? "" : "7dias")}>Fechando em breve</button>
          <button type="button" className={`chip${onlyFavs ? " active" : ""}`} onClick={() => setOnlyFavs(!onlyFavs)}>Minhas favoritas</button>
          <button type="button" className="chip" onClick={clear}>Limpar filtros</button>
        </div>
        <div className="toggle-row">
          <label>
            <input type="checkbox" checked={onlyOpen} onChange={(e) => setOnlyOpen(e.target.checked)} />{" "}
            Somente vagas com inscrições abertas
          </label>
          <span>
            Ver como:{" "}
            <button type="button" className={`chip${view === "lista" ? " active" : ""}`} onClick={() => setView("lista")}>Lista</button>{" "}
            <button type="button" className={`chip${view === "mapa" ? " active" : ""}`} onClick={() => setView("mapa")}>Mapa</button>
          </span>
        </div>
      </section>

      <p className="center muted">
        {filtered.length} oportunidade(s) encontrada(s)
        {onlyOpen ? " com inscrições abertas" : ""}.
      </p>

      {view === "mapa" ? (
        <MapJobs jobs={filtered} />
      ) : filtered.length === 0 ? (
        <p className="empty">
          Nenhuma vaga encontrada com esses filtros. Limpe os filtros ou entre no
          canal do WhatsApp para receber as próximas vagas.
        </p>
      ) : (
        <ul className="job-list">
          {filtered.map((j) => (
            <li key={j.slug} className="job-item">
              <h3><Link href={`/vagas/${j.slug}`}>{j.title}</Link></h3>
              <p className="job-meta">
                {j.company} · {j.city}/{j.state} · {j.contract}
                {j.salary ? ` · ${j.salary}` : ""} ·{" "}
                <span className="deadline">{formatDeadline(j.deadline)}</span>
              </p>
              <p>{j.description.length > 240 ? j.description.slice(0, 240) + "…" : j.description}</p>
              <div className="job-links">
                <Link href={`/vagas/${j.slug}`}>Ver detalhes da vaga</Link>
                {j.applyUrl && (
                  <a href={j.applyUrl} target="_blank" rel="noreferrer">{j.applyLabel}</a>
                )}
                <button type="button" onClick={() => toggle(j.slug)}>
                  {favs.includes(j.slug) ? "★ Favoritada" : "☆ Favoritar"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
