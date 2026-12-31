import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-page center">
      <h1>Página não encontrada</h1>
      <p className="center">
        A página que você procura não existe ou a vaga já foi encerrada e
        removida. Veja as vagas abertas agora:
      </p>
      <div className="btn-row">
        <Link className="btn" href="/vagas">Ver vagas abertas</Link>
      </div>
    </div>
  );
}
