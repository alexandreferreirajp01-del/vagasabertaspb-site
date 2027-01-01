import type { Metadata } from "next";
import { JOBS, isOpen } from "@/lib/jobs";
import JobExplorer from "@/components/JobExplorer";
import MapJobs from "@/components/MapJobs";

export const metadata: Metadata = {
  title: "Todas as vagas",
  description:
    "Busque vagas por cidade, empresa, função, categoria, contrato, salário e prazo. Vagas em João Pessoa/PB, home office, concursos e cursos gratuitos.",
 alternates:{canonical:"/vagas"}};

export default async function VagasPage({
  searchParams,
}: {
  searchParams: Promise<{ cidade?: string; categoria?: string }>;
}) {
  const sp = await searchParams;
  return (
    <>
      <h1>Todas as vagas e oportunidades</h1>
      <p className="center muted">
        Use os filtros abaixo para encontrar a vaga certa para você. Cada anúncio
        traz empresa, cidade, prazo e o link oficial para enviar o currículo ou
        fazer a inscrição.
      </p>
      <MapJobs jobs={JOBS.filter(j=>isOpen(j))} /><JobExplorer
        jobs={JOBS}
        initialCity={sp.cidade || ""}
        initialCategory={sp.categoria || ""}
      />
    </>
  );
}
