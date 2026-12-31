"use client";

import { useEffect, useState } from "react";

export function useFavorites() {
  const [favs, setFavs] = useState<string[]>([]);
  useEffect(() => {
    try {
      setFavs(JSON.parse(localStorage.getItem("vagas-favoritas") || "[]"));
    } catch {}
  }, []);
  const toggle = (slug: string) => {
    setFavs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      try { localStorage.setItem("vagas-favoritas", JSON.stringify(next)); } catch {}
      return next;
    });
  };
  return { favs, toggle };
}

export default function JobActions({ slug, title }: { slug: string; title: string }) {
  const { favs, toggle } = useFavorites();
  const [msg, setMsg] = useState("");
  const share = async () => {
    const url = `${window.location.origin}/vagas/${slug}`;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        setMsg("Link copiado!");
      }
    } catch {}
  };
  return (
    <span className="job-links">
      <button type="button" onClick={() => toggle(slug)}>
        {favs.includes(slug) ? "★ Favoritada" : "☆ Favoritar"}
      </button>
      <button type="button" onClick={share}>Compartilhar</button>
      {msg && <span>{msg}</span>}
    </span>
  );
}
