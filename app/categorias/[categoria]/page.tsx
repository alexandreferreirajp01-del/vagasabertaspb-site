import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, jobsByCategory, type Category } from "@/lib/jobs";
import JobExplorer from "@/components/JobExplorer";
import MapJobs from "@/components/MapJobs";

export function generateStaticParams() {
  return (Object.keys(CATEGORIES) as Category[]).map((categoria) => ({ categoria }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string }>;
}): Promise<Metadata> {
  const { categoria } = await params;
  const cat = CATEGORIES[categoria as Category];
  if (!cat) return {};
  return { title: cat.label, description: cat.intro.slice(0, 160) };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categoria: string }>;
}) {
  const { categoria } = await params;
  const cat = CATEGORIES[categoria as Category];
  if (!cat) notFound();
  const jobs = jobsByCategory(categoria as Category);
  return (
    <>
      <h1>{cat.label}</h1>
      <p className="text-page">{cat.intro}</p>
      <JobExplorer jobs={jobs} initialCategory={categoria} />
      <MapJobs jobs={jobs} />
    </>
  );
}
