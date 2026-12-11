'use client';

import { motion } from 'framer-motion';

const metrics = [
  { value: '3x', label: 'mais conversões' },
  { value: '24/7', label: 'automação' },
  { value: '98%', label: 'satisfação' },
];

const benefits = [
  'Estrutura pronta para vender em poucos dias',
  'Design premium com foco em ação e clareza',
  'Animações suaves que aumentam confiança',
];

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="mb-4 inline-flex rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-sm font-medium text-brand-100">
              Landing Page moderna para vender mais
            </p>
            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-7xl">
              Transforme visitantes em clientes com uma presença online irresistível.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300 sm:text-xl">
              Crie uma experiência premium, rápida e persuasiva que comunica valor em segundos e guia o usuário até à compra.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#cta"
                className="rounded-full bg-brand-500 px-6 py-3 text-center font-semibold text-white shadow-glow transition hover:bg-brand-600"
              >
                Quero vender mais
              </a>
              <a
                href="#benefits"
                className="rounded-full border border-slate-700 px-6 py-3 text-center font-semibold text-slate-100 transition hover:border-brand-500 hover:text-brand-100"
              >
                Ver benefícios
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {metrics.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <p className="text-2xl font-bold text-white">{item.value}</p>
                  <p className="mt-1 text-sm text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl backdrop-blur-xl"
          >
            <div className="rounded-[1.5rem] border border-brand-500/20 bg-gradient-to-br from-brand-500/20 via-slate-900 to-cyan-500/10 p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200">Oferta especial</span>
                <span className="text-sm text-slate-400">Hoje</span>
              </div>
              <h2 className="mt-6 text-2xl font-semibold text-white">Estratégia completa para crescer online</h2>
              <p className="mt-3 text-slate-300">
                Posicionamento, conteúdo, conversão e automação em um único fluxo de alto impacto.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-500" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <div id="cta" className="mt-8 rounded-2xl border border-white/10 bg-slate-950/80 p-4">
                <p className="text-sm text-slate-400">Pagamento seguro</p>
                <p className="mt-2 text-3xl font-bold text-white">A partir de R$ 497</p>
                <a href="#" className="mt-4 inline-flex w-full justify-center rounded-full bg-white px-4 py-3 font-semibold text-slate-950 transition hover:bg-slate-200">
                  Reservar agora
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="benefits" className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ['Velocidade', 'Seu site pode carregar em poucos segundos e gerar mais confiança.'],
            ['Conversão', 'Cada bloco é desenhado para induzir ação e reduzir atrito.'],
            ['Escalabilidade', 'A estrutura cresce com o seu negócio e novos produtos.'],
          ].map(([title, text]) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-slate-400">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
