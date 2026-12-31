import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JOBS, CATEGORIES, formatDeadline, getJob, isOpen } from "@/lib/jobs";
import { SITE } from "@/lib/site";
import JobActions from "@/components/JobActions";
import MapJobs from "@/components/MapJobs";

export function generateStaticParams() {
  return JOBS.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return {};
  return {
    title: `${job.title} — ${job.company} (${job.city}/${job.state})`,
    description: job.description.slice(0, 160),
  };
}

// Transforma URLs e e-mails do texto em links clicáveis.
function linkify(text: string) {
  const parts = text.split(/(https?:\/\/[^\s]+|[\w.+-]+@[\w-]+\.[\w.]+)/g);
  return parts.map((part, i) => {
    if (/^https?:\/\//.test(part))
      return (
        <a key={i} href={part} target="_blank" rel="noreferrer">
          {part}
        </a>
      );
    if (/^[\w.+-]+@/.test(part))
      return (
        <a key={i} href={`mailto:${part}`}>
          {part}
        </a>
      );
    return <span key={i}>{part}</span>;
  });
}

export default async function JobPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();
  const open = isOpen(job);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.publishedAt,
    ...(job.deadline ? { validThrough: job.deadline } : {}),
    employmentType: job.contract,
    hiringOrganization: { "@type": "Organization", name: job.company },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.city,
        addressRegion: job.state,
        addressCountry: "BR",
      },
    },
    ...(job.remote ? { jobLocationType: "TELECOMMUTE" } : {}),
  };
  const related = JOBS.filter(
    (j) => j.slug !== job.slug && j.category === job.category && isOpen(j)
  ).slice(0, 4);

  return (
    <article className="text-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <p className="center muted">
        <Link href="/vagas">Vagas</Link> ·{" "}
        <Link href={`/categorias/${job.category}`}>{CATEGORIES[job.category].label}</Link>
      </p>
      <h1>{job.title}</h1>
      <p className="center muted">
        {job.company} · {job.city}/{job.state} · {job.contract}
        {job.salary ? ` · ${job.salary}` : ""}
        <br />
        <strong style={{ color: open ? "#b3261e" : "#5b6675" }}>
          {open ? formatDeadline(job.deadline) : "Inscrições encerradas"}
        </strong>
      </p>
      <p>{linkify(job.description)}</p>
      <div className="btn-row">
        {job.applyUrl && open && (
          <a className="btn green" href={job.applyUrl} target="_blank" rel="noreferrer">
            {job.applyLabel}
          </a>
        )}
        <a className="btn light" href={SITE.channelUrl} target="_blank" rel="noreferrer">
          Receber vagas no WhatsApp
        </a>
      </div>
      <p className="center">
        <JobActions slug={job.slug} title={`${job.title} — ${job.company}`} />
      </p>
      <p className="muted">
        Aviso importante: a {SITE.name} apenas divulga a oportunidade. Nunca pague
        taxa, curso ou kit para se candidatar. Confira sempre os dados na página
        oficial da empresa ou do órgão antes de enviar documentos.
      </p>
      <div className="ad-slot">Espaço reservado para publicidade (Google AdSense)</div>
      <MapJobs jobs={[job]} />
      {related.length > 0 && (
        <>
          <h2>Outras oportunidades parecidas</h2>
          <ul className="job-list">
            {related.map((j) => (
              <li key={j.slug} className="job-item">
                <h3><Link href={`/vagas/${j.slug}`}>{j.title}</Link></h3>
                <p className="job-meta">
                  {j.company} · {j.city}/{j.state} · {formatDeadline(j.deadline)}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}
