"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      if (!localStorage.getItem("cookies-aceitos")) setShow(true);
    } catch {
      setShow(true);
    }
  }, []);
  if (!show) return null;
  return (
    <div className="cookie-banner" role="dialog" aria-label="Aviso de cookies">
      <p>
        Usamos cookies para melhorar sua experiência e exibir publicidade
        (Google AdSense). Ao continuar navegando, você concorda com nossa{" "}
        <Link href="/cookies">Política de Cookies</Link> e com a{" "}
        <Link href="/privacidade">Política de Privacidade</Link>.
      </p>
      <button
        className="btn"
        onClick={() => {
          try { localStorage.setItem("cookies-aceitos", "1"); } catch {}
          setShow(false);
        }}
      >
        Entendi e aceito
      </button>
    </div>
  );
}
