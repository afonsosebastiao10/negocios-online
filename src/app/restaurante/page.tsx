'use client';

import { motion } from 'framer-motion';
import { useRef, useState, type FormEvent } from 'react';

const menuSections = [
  {
    title: 'Entradas',
    items: [
      {
        name: 'Carne de Porco à Alentejana',
        description: 'Tiras de carne, batata, cebola e pimento num toque de tradição.',
        price: '€14',
      },
      {
        name: 'Amêijoas à Bulhão Pato',
        description: 'Marisco fresco em molho de alho e coentros com pão tostado.',
        price: '€16',
      },
      {
        name: 'Tábua de Queijos da Região',
        description: 'Seleção premium com pão caseiro, frutos secos e mel.',
        price: '€18',
      },
    ],
  },
  {
    title: 'Especialidades Tradicionais / Marisco',
    items: [
      {
        name: 'Bacalhau à Brás da Foz',
        description: 'Bacalhau desfiado, batata, cebola, ovo e azeite com sabor caseiro.',
        price: '€22',
      },
      {
        name: 'Arroz de Marisco da Casa',
        description: 'Arroz cremoso com camarão, lula, mexilhão e açafrão.',
        price: '€28',
      },
      {
        name: 'Sardinhas Assadas',
        description: 'Sardinhas grelhadas com ervas aromáticas e legumes da época.',
        price: '€20',
      },
    ],
  },
  {
    title: 'Sobremesas',
    items: [
      {
        name: 'Pudim de Ovos Caseiro',
        description: 'Pudim cremoso com caramelização suave e sabor autêntico.',
        price: '€8',
      },
      {
        name: 'Tarte de Maçã da Foz',
        description: 'Tarte artesanal com canela, açúcar e compota de maçã.',
        price: '€7',
      },
      {
        name: 'Panna Cotta de Baunilha',
        description: 'Textura leve, finalizada com frutos vermelhos e calda.',
        price: '€9',
      },
    ],
  },
];

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Facebook', href: 'https://www.facebook.com/' },
  { label: 'TripAdvisor', href: 'https://www.tripadvisor.com/' },
];

export default function RestaurantePage() {
  const reservasRef = useRef<HTMLElement | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const scrollToReservations = () => {
    reservasRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(245,158,11,0.16),_transparent_32%),linear-gradient(135deg,_#07111f_0%,_#0f172a_45%,_#111827_100%)] text-slate-100">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="mb-4 inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-sm font-medium text-amber-200">
              Foz do Minho • Cozinha tradicional com alma atlântica
            </p>
            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-7xl">
              Tradição portuguesa, sabor de mar e uma experiência premium à beira-mar.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300 sm:text-xl">
              Entre aromas de marisco, receitas de casa e a hospitalidade de sempre, o restaurante Foz do Minho transforma cada refeição num momento memorável.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={scrollToReservations}
                className="rounded-full bg-amber-500 px-6 py-3 text-center font-semibold text-slate-950 shadow-[0_0_30px_rgba(245,158,11,0.3)] transition hover:bg-amber-400"
              >
                Reservar mesa
              </button>
              <a
                href="#menu"
                className="rounded-full border border-slate-700 px-6 py-3 text-center font-semibold text-slate-100 transition hover:border-amber-400 hover:text-amber-200"
              >
                Ver cardápio
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl backdrop-blur-xl"
          >
            <div className="rounded-[1.5rem] border border-amber-400/20 bg-gradient-to-br from-amber-500/20 via-slate-900 to-cyan-500/10 p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200">
                  Especial da semana
                </span>
                <span className="text-sm text-slate-400">Marisco fresco</span>
              </div>
              <h2 className="mt-6 text-2xl font-semibold text-white">Sabores de Caminha, servidos com requinte.</h2>
              <p className="mt-3 text-slate-300">
                Escolha entre pratos tradicionais, marisco preparado no momento e sobremesas de casa.
              </p>
              <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/80 p-4">
                <p className="text-sm text-slate-400">Horário</p>
                <p className="mt-2 text-2xl font-bold text-white">12h–15h • 19h–22h</p>
                <p className="mt-2 text-sm text-slate-400">Fecha à quinta-feira</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">Cardápio</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Pratos que contam histórias, servidos com sofisticação.</h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {menuSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: sectionIndex * 0.08 }}
              className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur"
            >
              <h3 className="text-xl font-semibold text-amber-200">{section.title}</h3>
              <div className="mt-5 space-y-4">
                {section.items.map((item) => (
                  <motion.div
                    key={item.name}
                    whileHover={{ y: -4, scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-2xl border border-white/10 bg-slate-950/50 p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-white">{item.name}</p>
                        <p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p>
                      </div>
                      <span className="whitespace-nowrap text-sm font-semibold text-amber-300">{item.price}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section ref={reservasRef} className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] border border-amber-400/20 bg-slate-900/70 p-8 shadow-2xl"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">Reservas</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Reserve a sua mesa com um toque especial.</h2>
            <p className="mt-4 text-slate-300">
              Preencha os dados e prepararemos uma experiência acolhedora no nosso espaço, com atenção aos detalhes e ao melhor sabor da região.
            </p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
              <p className="font-medium text-white">Sugestão de experiência</p>
              <p className="mt-2">Mesa para 2 ou 4 pessoas, vista para o exterior e atendimento dedicado.</p>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-200">Nome</span>
                <input required className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none ring-0 transition focus:border-amber-400" placeholder="O seu nome" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-200">Telemóvel</span>
                <input required type="tel" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-amber-400" placeholder="912 345 678" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-200">Data</span>
                <input required type="date" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-amber-400" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-200">Hora</span>
                <input required type="time" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-amber-400" />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-medium text-slate-200">Número de Pessoas</span>
              <select required className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-amber-400">
                <option value="">Selecione</option>
                <option value="2">2 pessoas</option>
                <option value="4">4 pessoas</option>
                <option value="6">6 pessoas</option>
                <option value="8">8 pessoas</option>
              </select>
            </label>
            <button className="mt-6 w-full rounded-full bg-amber-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-400">
              Confirmar Reserva
            </button>
            {submitted && (
              <p className="mt-4 text-sm font-medium text-emerald-300">
                Reserva enviada com sucesso. Entraremos em contacto brevemente.
              </p>
            )}
          </motion.form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-2xl lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">Localização</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Encontre-nos em Vilarelho, Caminha.</h2>
            <p className="mt-4 text-slate-300">
              Rua de Esteiro 207, Vilarelho, Caminha
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Rua+de+Esteiro+207+Vilarelho%2C+Caminha"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex rounded-full bg-amber-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-400"
            >
              Como Chegar (Google Maps)
            </a>
          </div>
          <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-amber-500/10 to-cyan-500/10 p-6">
            <div className="rounded-[1.25rem] border border-white/10 bg-slate-950/80 p-6 text-sm text-slate-300">
              <p className="text-lg font-semibold text-white">A nossa casa</p>
              <p className="mt-3">Um espaço acolhedor, com a serenidade da costa e o calor da tradição portuguesa.</p>
              <p className="mt-4 font-medium text-amber-200">Telefone: 258 921 784</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-lg font-semibold text-white">Foz do Minho</p>
            <p className="mt-2 text-sm text-slate-400">Horário: 12h–15h e 19h–22h • Fecha à quinta-feira</p>
            <p className="mt-1 text-sm text-slate-400">Telefone: 258 921 784</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-amber-400 hover:text-amber-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
