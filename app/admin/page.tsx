"use client";

import { useState } from "react";

// Área do administrador: gera o bloco da vaga pronto para colar em
// lib/jobs.ts no GitHub. Ao fazer commit, a Vercel publica sozinha.
export default function AdminPage() {
  const [form, setForm] = useState({
    title: "", company: "", city: "João Pessoa", state: "PB",
    category: "joao-pessoa", role: "", contract: "CLT",
    salary: "", deadline: "", description: "", applyUrl: "",
  });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const slug = `${form.title} ${form.company}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const today = new Date().toISOString().slice(0, 10);
  const snippet = `  {
    slug: "${slug || "nova-vaga"}",
    title: "${form.title}",
    company: "${form.company}",
    city: "${form.city}",
    state: "${form.state}",
    lat: -7.1195,
    lng: -34.845,
    category: "${form.category}",
    role: "${form.role}",
    contract: "${form.contract}",${form.salary ? `\n    salary: "${form.salary}",` : ""}${form.deadline ? `\n    deadline: "${form.deadline}",` : ""}
    description:
      "${form.description.replace(/"/g, "'")}",
    applyUrl: "${form.applyUrl}",
    applyLabel: "Enviar currículo",
    publishedAt: "${today}",
  },`;

  return (
    <div className="text-page">
      <h1>Área do administrador</h1>
      <p>
        Preencha os dados da vaga. O bloco de código abaixo é gerado
        automaticamente: copie e cole dentro da lista <code>JOBS</code> no
        arquivo <code>lib/jobs.ts</code> do repositório no GitHub. Ao salvar
        (commit), a Vercel publica a vaga no site em poucos minutos.
      </p>
      <form className="contact" onSubmit={(e) => e.preventDefault()}>
        <input placeholder="Cargo / título da vaga" value={form.title} onChange={(e) => set("title", e.target.value)} />
        <input placeholder="Empresa" value={form.company} onChange={(e) => set("company", e.target.value)} />
        <input placeholder="Cidade" value={form.city} onChange={(e) => set("city", e.target.value)} />
        <input placeholder="UF" value={form.state} onChange={(e) => set("state", e.target.value)} />
        <select value={form.category} onChange={(e) => set("category", e.target.value)}>
          <option value="joao-pessoa">João Pessoa/PB</option>
          <option value="home-office">Home Office</option>
          <option value="concursos">Concursos</option>
          <option value="cursos">Cursos Gratuitos</option>
          <option value="estagio">Estágio</option>
        </select>
        <input placeholder="Função / área (ex.: Vendas)" value={form.role} onChange={(e) => set("role", e.target.value)} />
        <input placeholder="Contrato (CLT, estágio, escala...)" value={form.contract} onChange={(e) => set("contract", e.target.value)} />
        <input placeholder="Salário (opcional)" value={form.salary} onChange={(e) => set("salary", e.target.value)} />
        <label>
          Prazo final das inscrições{" "}
          <input type="date" value={form.deadline} onChange={(e) => set("deadline", e.target.value)} />
        </label>
        <textarea rows={5} placeholder="Descrição completa da vaga em texto" value={form.description} onChange={(e) => set("description", e.target.value)} />
        <input placeholder="Link para enviar currículo / inscrição" value={form.applyUrl} onChange={(e) => set("applyUrl", e.target.value)} />
      </form>
      <h2>Bloco pronto para colar em lib/jobs.ts</h2>
      <pre style={{ background: "#f4f7fb", border: "1px solid #dde3ec", borderRadius: 10, padding: 14, whiteSpace: "pre-wrap", overflowWrap: "anywhere", fontSize: 13 }}>
        {snippet}
      </pre>
      <div className="btn-row">
        <button className="btn" onClick={() => navigator.clipboard?.writeText(snippet)}>
          Copiar bloco da vaga
        </button>
      </div>
    </div>
  );
}
