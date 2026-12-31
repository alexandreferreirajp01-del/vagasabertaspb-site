# Vagas Abertas PB — vagasabertaspb.com.br

Site institucional e dinâmico da **Vagas Abertas PB** (@vagasabertaspb), de
Alexandre Ferreira (AF Serviços Digitais). Vagas de emprego na Paraíba e home
office para todo o Brasil, concursos, cursos gratuitos e dicas de carreira.
Vagas em texto com links (sem imagem), filtros didáticos por cidade, empresa,
função, categoria, contrato, salário e prazo, mapa de localização das vagas e
páginas obrigatórias para monetização no Google AdSense.

## Tecnologia

- Next.js (App Router) + React + TypeScript — pronto para a **Vercel**
- Sem banco de dados: as vagas ficam em `lib/jobs.ts` (seed com as vagas da
  semana de 30/12/2026) e os artigos em `lib/blog.ts`
- SEO: metadata, sitemap.xml, robots.txt, dados estruturados JobPosting e FAQ

## Publicar uma vaga nova

1. Abra a página `/admin` do site e preencha os dados da vaga.
2. Copie o bloco gerado e cole dentro da lista `JOBS` em `lib/jobs.ts`
   (pode editar direto no GitHub, pelo botão de lápis do arquivo).
3. Faça commit na branch `main` — a Vercel publica automaticamente.

Para tirar uma vaga do ar, apague o bloco dela em `lib/jobs.ts` (vagas com
prazo vencido somem sozinhas da lista de abertas).

## Rodar localmente

```bash
npm install
npm run dev
```

## Deploy na Vercel + domínio

1. Na Vercel: **Add New → Project → Import** este repositório do GitHub.
   Framework preset: Next.js (detectado automaticamente). Deploy.
2. No projeto: **Settings → Domains → Add** `vagasabertaspb.com.br` e
   `www.vagasabertaspb.com.br`.
3. Na Hostinger (onde o domínio está registrado), em DNS, crie os registros
   que a Vercel mostrar — normalmente:
   - `A` `@` → `76.76.21.21`
   - `CNAME` `www` → `cname.vercel-dns.com`
   (Use exatamente os valores exibidos pela Vercel no seu projeto.)
4. Aguarde a propagação do DNS e o certificado HTTPS automático.

## Google AdSense

1. Na Vercel, em **Settings → Environment Variables**, crie
   `NEXT_PUBLIC_ADSENSE_CLIENT` com seu ID (ex.: `ca-pub-0000000000000000`) e
   faça redeploy. O script do AdSense entra automaticamente em todas as
   páginas.
2. Edite `public/ads.txt`: troque `pub-0000000000000000` pelo seu ID de editor
   e remova o `#` da linha.
3. No AdSense, adicione o site `vagasabertaspb.com.br` e peça revisão depois
   que o domínio estiver no ar com conteúdo publicado.

Páginas obrigatórias já incluídas: Sobre, Autor, Contato, Política de
Privacidade (LGPD + cookies do Google), Termos de Uso, Política de Cookies,
FAQ e aviso de cookies.
