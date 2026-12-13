import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgePercent,
  ClipboardList,
  MessageCircle,
  Truck,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { IKEDA_UNITS } from "@/lib/whatsapp";

const WHATSAPP_SP =
  "https://wa.me/5518999990105?text=Ol%C3%A1!%20Quero%20conhecer%20as%20condi%C3%A7%C3%B5es%20de%20parceria%20da%20Distribuidora%20Ikeda.";

const SEGMENTOS = [
  "Bebidas",
  "Mercearia",
  "Biscoitos e snacks",
  "Laticínios",
  "Limpeza",
  "Higiene pessoal",
];

const BENEFICIOS: { icon: LucideIcon; titulo: string; texto: string }[] = [
  {
    icon: BadgePercent,
    titulo: "Tabela por parceiro",
    texto: "Cada parceiro vê os seus preços e ofertas exclusivas, sem tabela genérica de vitrine.",
  },
  {
    icon: ClipboardList,
    titulo: "Pedido por caixa ou fardo",
    texto: "Monte o pedido no seu ritmo, confira o total e envie — com o resumo no WhatsApp.",
  },
  {
    icon: Wallet,
    titulo: "Financeiro acompanhado",
    texto: "Faturas, limites e vencimentos visíveis no portal, sem ligar para perguntar.",
  },
];

const PASSOS = [
  {
    icon: ClipboardList,
    titulo: "1. Monte o pedido",
    texto: "No portal do parceiro, escolha os produtos por caixa ou fardo no seu catálogo.",
  },
  {
    icon: Truck,
    titulo: "2. Acompanhe a entrega",
    texto: "Veja o pedido em separação, em transporte e entregue, sem precisar telefonar.",
  },
  {
    icon: Wallet,
    titulo: "3. Organize as contas",
    texto: "Faturas e limite de crédito acompanhados na mesma tela, mês a mês.",
  },
];

function Marca() {
  return (
    <span className="flex flex-col items-start leading-none" aria-label="Ikeda Distribuidora">
      <span className="text-[34px] font-extrabold italic tracking-[-3px] text-[#ed622d]">
        ikeda<span className="align-super text-[10px] font-medium tracking-normal">®</span>
      </span>
      <span className="mt-1 text-[8px] font-semibold tracking-[2.4px] text-neutral-500">
        D I S T R I B U I D O R A
      </span>
    </span>
  );
}

export default function PublicHome() {
  return (
    <div className="min-h-screen bg-[#f7f8fa] text-[#272d32]">
      <header className="sticky top-0 z-40 border-b border-[#e9ebee] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-4 px-5">
          <Link href="/" aria-label="Ikeda Distribuidora, página inicial">
            <Marca />
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-medium text-neutral-600 md:flex" aria-label="Navegação principal">
            <a href="#segmentos">Segmentos</a>
            <a href="#como-funciona">Como funciona</a>
            <a href="#contato">Contato</a>
          </nav>
          <Link href="/portal" className="button primary">
            Portal do parceiro <ArrowUpRight size={16} />
          </Link>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-2">
          <div>
            <p className="mb-4 flex items-center gap-2 text-xs font-bold tracking-[1.6px] text-[#b27858]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#e08b57]" />
              DISTRIBUIDORA DE ALIMENTOS · JUNQUEIRÓPOLIS/SP
            </p>
            <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance md:text-5xl">
              Seu estoque abastecido, <span className="text-[#dc6b35]">sem perder tempo no telefone.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-neutral-600">
              Atendemos mercados e comércios de Junqueirópolis, Dracena e toda a Alta Paulista com
              tabela por parceiro, pedido por caixa e acompanhamento de entregas e faturas no portal.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/portal" className="button primary">
                Ver o portal do parceiro <ArrowRight size={16} />
              </Link>
              <a href={WHATSAPP_SP} target="_blank" rel="noreferrer" className="button secondary">
                <MessageCircle size={16} /> Falar com vendas
              </a>
            </div>
            <p className="mt-6 text-xs font-medium tracking-wide text-neutral-500">
              Desde 1981 · Junqueirópolis/SP · Ao lado do seu negócio
            </p>
          </div>
          <img
            src="/images/hero-groceries.jpg"
            alt="Carrinho de compras abastecido com produtos de mercearia"
            className="h-[320px] w-full rounded-xl object-cover shadow-sm md:h-[380px]"
          />
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-6" aria-label="Vantagens do portal">
          <div className="grid gap-4 md:grid-cols-3">
            {BENEFICIOS.map((item) => (
              <article key={item.titulo} className="rounded-lg border border-[#e9ebee] bg-white p-6">
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#fff0e7] text-[#e0672f]">
                  <item.icon size={22} />
                </span>
                <h2 className="text-base font-semibold">{item.titulo}</h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.texto}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="segmentos" className="mx-auto max-w-6xl px-5 py-10">
          <h2 className="text-2xl font-semibold tracking-tight">Segmentos atendidos</h2>
          <p className="mt-2 text-sm text-neutral-600">
            O catálogo do parceiro é organizado por categoria para você montar o pedido rápido:
          </p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Categorias do catálogo">
            {SEGMENTOS.map((segmento) => (
              <li
                key={segmento}
                className="rounded-full border border-[#f0d9c8] bg-[#fff4ec] px-4 py-2 text-sm font-medium text-[#9a5a34]"
              >
                {segmento}
              </li>
            ))}
          </ul>
        </section>

        <section id="como-funciona" className="border-y border-[#e9ebee] bg-white">
          <div className="mx-auto max-w-6xl px-5 py-12">
            <h2 className="text-2xl font-semibold tracking-tight">Como funciona</h2>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {PASSOS.map((passo) => (
                <article key={passo.titulo} className="rounded-lg border border-[#e9ebee] bg-[#fcfcfb] p-6">
                  <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#eef2fc] text-[#4a6b9e]">
                    <passo.icon size={22} />
                  </span>
                  <h3 className="text-base font-semibold">{passo.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{passo.texto}</p>
                </article>
              ))}
            </div>
            <Link href="/portal" className="text-button orange-text mt-7 inline-flex">
              Conhecer o portal do parceiro <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <section id="contato" className="mx-auto max-w-6xl px-5 py-12">
          <h2 className="text-2xl font-semibold tracking-tight">Fale com a gente</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {IKEDA_UNITS.map((unidade) => (
              <article key={unidade.id} className="rounded-lg border border-[#e9ebee] bg-white p-6">
                <h3 className="text-base font-semibold">{unidade.name}</h3>
                <p className="mt-1 text-sm text-neutral-600">Atende: {unidade.region}</p>
                <a
                  href={`https://wa.me/${unidade.phone}?text=Ol%C3%A1!%20Quero%20conhecer%20as%20condi%C3%A7%C3%B5es%20de%20parceria%20da%20Distribuidora%20Ikeda.`}
                  target="_blank"
                  rel="noreferrer"
                  className="button secondary mt-4"
                >
                  <MessageCircle size={16} /> Falar no WhatsApp
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e9ebee] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-neutral-500">
          <span className="flex items-center gap-3">
            <span className="text-lg font-extrabold italic tracking-[-1.5px] text-[#c0c2c5]">ikeda</span>
            Desde 1981, crescendo com você. Demonstração pública — dados fictícios.
          </span>
          <span className="flex items-center gap-4">
            <Link href="/portal" className="font-semibold text-[#b35a28] hover:underline">
              Portal do parceiro
            </Link>
            <a
              href="https://wa.me/5518998133524"
              target="_blank"
              rel="noreferrer"
              aria-label="Falar com Murilo Mota no WhatsApp"
              className="hover:text-[#b35a28]"
            >
              Desenvolvido por Murilo Mota · 55 (18) 99813-3524
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
