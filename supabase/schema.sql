create extension if not exists pgcrypto;
create table if not exists vagas(id uuid primary key default gen_random_uuid(),slug text unique not null,titulo text not null,empresa text not null,cidade text,estado text,categoria text,funcao text,contrato text,salario text,prazo date,descricao text,link_candidatura text,arte_url text,status text default 'publicada',publicada_em timestamptz default now(),criada_em timestamptz default now());
create table if not exists clientes(id uuid primary key default gen_random_uuid(),nome text,empresa text,email text,whatsapp text,cnpj text,criado_em timestamptz default now());
create table if not exists pedidos(id uuid primary key default gen_random_uuid(),cliente_id uuid references clientes(id),plano_dias int not null,valor numeric(10,2) not null,status_pagamento text default 'pendente',provedor text default 'asaas',pagamento_id text,horario_postagem time,data_inicio date,arte_url text,descricao_vaga text,whatsapp_curriculos text,criado_em timestamptz default now(),pago_em timestamptz);
create table if not exists programacao(id uuid primary key default gen_random_uuid(),pedido_id uuid references pedidos(id),vaga_id uuid references vagas(id),data_postagem date not null,horario time not null,redes text[] default array['instagram','facebook','threads','x','linkedin','pinterest','site','whatsapp_canal','telegram'],status text default 'agendada',criada_em timestamptz default now());
create table if not exists mensagens(id uuid primary key default gen_random_uuid(),nome text,email text,mensagem text,criada_em timestamptz default now());
alter table vagas enable row level security; alter table clientes enable row level security; alter table pedidos enable row level security; alter table programacao enable row level security; alter table mensagens enable row level security;
create policy "vagas publicas" on vagas for select using(status='publicada');
insert into storage.buckets(id,name,public) values('artes-vagas','artes-vagas',true) on conflict do nothing;

create table if not exists public.forum_posts(id uuid primary key default gen_random_uuid(),autor text,texto text not null,criado_em timestamptz default now());
alter table public.forum_posts enable row level security;
create policy "forum leitura publica" on public.forum_posts for select using(true);
create policy "forum postar logado" on public.forum_posts for insert to authenticated with check(true);
