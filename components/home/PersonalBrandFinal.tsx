"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Dumbbell, Instagram, Laptop2, Send, Sparkles, Youtube } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SITE } from "@/lib/site";
import { useI18n } from "@/components/i18n-provider";
import { track } from "@/lib/analytics";
import { TikTokIcon, XIcon } from "@/components/ui/social-icons";
import type { Lang } from "@/lib/i18n";

type ChannelKey = "youtube" | "instagram" | "tiktok" | "x" | "telegram";

const COPY: Record<Lang, {
  eyebrow: string;
  titleA: string;
  titleB: string;
  p1: string;
  p2: string;
  lanes: { title: string; text: string }[];
  network: string;
  channels: Record<ChannelKey, string>;
  whips: { text: string; action: string; clips: string };
}> = {
  en: {
    eyebrow: "Vlad Kuzmenko",
    titleA: "Build things that ",
    titleB: "work in the real world.",
    p1: "My focus is simple: turn attention into demand, demand into working systems, and ideas into products people can actually use. The tools change; the standard does not.",
    p2: "I apply the same standard outside client work: training, technology, machines, environment and decisions that compound into better execution over a long horizon.",
    lanes: [
      { title: "Business & systems", text: "Demand, websites, AI, automation and sales treated as one path from attention to a measurable business result." },
      { title: "Discipline & performance", text: "Training and combat sports as a practical standard for consistency, focus and resilience when motivation disappears." },
      { title: "Perspective & environment", text: "Technology, machines, travel and ideas that sharpen judgment and widen the context behind decisions." },
    ],
    network: "Follow the part of the work and life that helps you move",
    whips: {
      text: "Short edits with cars, bikes and ATVs, on the road and off it.",
      action: "Join the Telegram channel",
      clips: "Watch Whips clips",
    },
    channels: {
      youtube: "Long-form ideas, projects, decisions and the thinking behind the work.",
      instagram: "Daily life, training, machines and selected project moments.",
      tiktok: "Short observations, ideas and experiments built for fast attention.",
      x: "Concise thoughts on business, systems, decisions and execution.",
      telegram: "Direct updates, working notes and things that do not fit the other platforms.",
    },
  },
  ua: {
    eyebrow: "Vlad Kuzmenko",
    titleA: "Будувати те, що ",
    titleB: "працює в реальності.",
    p1: "Мій фокус простий: перетворювати увагу на попит, попит — на робочі системи, а ідеї — на продукти, якими люди реально користуються. Інструменти змінюються, стандарт — ні.",
    p2: "Той самий стандарт я переношу за межі клієнтської роботи: тренування, технології, машини, середовище та рішення, які на довгій дистанції посилюють якість виконання.",
    lanes: [
      { title: "Бізнес і системи", text: "Попит, сайти, AI, автоматизація та продажі як один шлях від уваги до вимірюваного бізнес-результату." },
      { title: "Дисципліна і форма", text: "Тренування та єдиноборства як практичний стандарт послідовності, концентрації й витривалості, коли мотивація зникає." },
      { title: "Середовище і перспектива", text: "Технології, машини, подорожі та ідеї, які загострюють судження й розширюють контекст рішень." },
    ],
    network: "Оберіть ту частину роботи й життя, яка допомагає рухатися вам",
    whips: {
      text: "Короткі відео з авто, мотоциклами й квадроциклами на дорозі та бездоріжжі.",
      action: "Приєднатися до каналу в Telegram",
      clips: "Дивитися ролики Whips",
    },
    channels: {
      youtube: "Довгі відео про ідеї, проєкти, рішення та логіку роботи.",
      instagram: "Повсякденне життя, тренування, машини й вибрані моменти з проєктів.",
      tiktok: "Короткі спостереження, ідеї та експерименти, створені для швидкої уваги.",
      x: "Короткі думки про бізнес, системи, рішення та виконання.",
      telegram: "Прямі оновлення, робочі нотатки й те, що не підходить іншим платформам.",
    },
  },
  ru: {
    eyebrow: "Vlad Kuzmenko",
    titleA: "Строить то, что ",
    titleB: "работает в реальности.",
    p1: "Мой фокус простой: превращать внимание в спрос, спрос — в работающие системы, а идеи — в продукты, которыми люди реально пользуются. Инструменты меняются, стандарт — нет.",
    p2: "Тот же стандарт я переношу за пределы клиентской работы: тренировки, технологии, машины, среда и решения, которые на длинной дистанции усиливают качество реализации.",
    lanes: [
      { title: "Бизнес и системы", text: "Спрос, сайты, AI, автоматизация и продажи как один путь от внимания до измеримого бизнес-результата." },
      { title: "Дисциплина и форма", text: "Тренировки и единоборства как практический стандарт последовательности, концентрации и выдержки, когда мотивация исчезает." },
      { title: "Среда и перспектива", text: "Технологии, машины, путешествия и идеи, которые обостряют суждение и расширяют контекст решений." },
    ],
    network: "Выберите ту часть работы и жизни, которая помогает двигаться вам",
    whips: {
      text: "Короткие ролики с авто, мотоциклами и квадроциклами на дороге и вне её.",
      action: "Подписаться на канал в Telegram",
      clips: "Смотреть ролики Whips",
    },
    channels: {
      youtube: "Длинные видео про идеи, проекты, решения и логику работы.",
      instagram: "Повседневная жизнь, тренировки, машины и выбранные моменты из проектов.",
      tiktok: "Короткие наблюдения, идеи и эксперименты, созданные для быстрого внимания.",
      x: "Короткие мысли о бизнесе, системах, решениях и реализации.",
      telegram: "Прямые обновления, рабочие заметки и то, что не подходит другим платформам.",
    },
  },
};

const LANE_ICONS = [Laptop2, Dumbbell, Sparkles];

const CHANNELS: {
  key: ChannelKey;
  label: string;
  handle: string;
  href: string;
  icon: LucideIcon | ((props: { className?: string }) => JSX.Element);
  accent: string;
}[] = [
  { key: "youtube", label: "YouTube", handle: "@VladKuzmenkoSpeech", href: SITE.socials.youtube, icon: Youtube, accent: "rgba(239,68,68,.22)" },
  { key: "instagram", label: "Instagram", handle: "@VladKuzmenkoSXY", href: SITE.socials.instagram, icon: Instagram, accent: "rgba(217,70,239,.18)" },
  { key: "tiktok", label: "TikTok", handle: "@VladKuzmenkoSXY", href: SITE.socials.tiktok, icon: TikTokIcon, accent: "rgba(34,211,238,.17)" },
  { key: "x", label: "X", handle: "@VladKuzmenkoSXY", href: SITE.socials.x, icon: XIcon, accent: "rgba(255,255,255,.13)" },
  { key: "telegram", label: "Telegram", handle: "@VladKuzmenkoSXY", href: SITE.socials.telegram, icon: Send, accent: "rgba(56,189,248,.18)" },
];

export function PersonalBrandFinal() {
  const { lang } = useI18n();
  const reduced = useReducedMotion();
  const x = COPY[lang];

  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden bg-[#020202] py-24 md:py-32">
      <span id="content" className="absolute top-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-[660px] w-[94%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,.08),rgba(255,255,255,.014)_38%,transparent_70%)]" />
        <div className="absolute left-1/2 top-12 h-px w-[min(800px,78vw)] -translate-x-1/2 bg-gradient-to-r from-transparent via-amber-300/30 to-transparent shadow-[0_0_28px_rgba(212,175,55,.11)]" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col justify-center">
            <span className="text-[10px] font-semibold uppercase tracking-[.24em] text-amber-300/70">{x.eyebrow}</span>
            <h2 className="section-title mt-4 text-[clamp(2.55rem,4.6vw,4.35rem)] text-zinc-100">{x.titleA}<em className="gradient-gold-text font-normal italic">{x.titleB}</em></h2>
            <p className="section-lead mt-5 max-w-xl text-sm leading-7 text-zinc-300 sm:text-base sm:leading-8">{x.p1}</p>
            <p className="section-lead mt-3 max-w-xl text-sm leading-7 text-zinc-500 sm:leading-8">{x.p2}</p>

            <div className="mt-7 divide-y divide-white/[.07] border-y border-white/[.07]">
              {x.lanes.map((lane, index) => {
                const Icon = LANE_ICONS[index] ?? Sparkles;
                return (
                  <div key={lane.title} className="grid grid-cols-[42px_1fr] gap-4 py-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-300/[.14] bg-amber-300/[.035] text-amber-200/75"><Icon className="h-4 w-4" /></span>
                    <div><p className="text-sm font-semibold text-zinc-200">{lane.title}</p><p className="mt-1 text-xs leading-5 text-zinc-500">{lane.text}</p></div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[32px] border border-white/[.09] bg-[linear-gradient(145deg,rgba(255,255,255,.04),rgba(255,255,255,.012))] p-5 shadow-[0_42px_110px_-64px_rgba(0,0,0,.95)] sm:p-6">
            <div className="flex items-center justify-between gap-4 border-b border-white/[.07] pb-5">
              <div><p className="text-sm font-semibold text-zinc-100">{x.network}</p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-zinc-600">Vlad Kuzmenko network</p></div>
              <span className="h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_18px_rgba(212,175,55,.55)]" />
            </div>

            <div className="mt-4 space-y-2.5">
              {CHANNELS.map((channel, index) => {
                const Icon = channel.icon;
                return (
                  <motion.a key={channel.key} href={channel.href} target="_blank" rel="noopener noreferrer" onClick={() => track("social_outbound", { platform: channel.key })} whileHover={reduced ? undefined : { x: 4 }} className="group relative grid grid-cols-[42px_1fr_auto] items-center gap-3 overflow-hidden rounded-2xl border border-white/[.07] bg-black/30 p-3.5 transition-colors hover:border-white/[.14]">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-36 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" style={{ background: `radial-gradient(circle at left, ${channel.accent}, transparent 72%)` }} />
                    <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/[.09] bg-white/[.025] text-zinc-300 group-hover:text-white"><Icon className="h-4 w-4" /></span>
                    <div className="relative min-w-0">
                      <div className="flex items-center gap-2"><p className="text-sm font-semibold text-zinc-200">{channel.label}</p><span className="text-[9px] tracking-[.15em] text-zinc-700">0{index + 1}</span></div>
                      <p className="mt-0.5 text-xs text-amber-300/70">{channel.handle}</p>
                      <p className="mt-1 line-clamp-1 text-[11px] text-zinc-600 sm:text-xs">{x.channels[channel.key]}</p>
                    </div>
                    <ArrowUpRight className="relative h-4 w-4 text-zinc-700 transition-colors group-hover:text-amber-300" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>
        <section
          id="whips"
          aria-labelledby="whips-title"
          className="mx-auto mt-10 flex max-w-6xl scroll-mt-24 flex-col items-start gap-5 rounded-[28px] border border-amber-300/15 bg-amber-300/[.04] p-5 sm:p-7 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <h2 id="whips-title" className="text-xl font-semibold text-zinc-100">
              Vlad Kuzmenko Whips
            </h2>
            <p className="mt-2 text-sm leading-6 text-zinc-300">{x.whips.text}</p>
            <Link href="/whips" className="mt-2 inline-flex items-center gap-1 text-sm text-amber-200 hover:underline">
              {x.whips.clips}
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
          <a
            href={SITE.socials.telegramWhipsWebsite}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("social_outbound", { platform: "telegram", source: "whips" })}
            className="inline-flex max-w-full items-center gap-2 rounded-full bg-amber-200 px-4 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200 md:shrink-0"
          >
            <Send aria-hidden="true" className="h-4 w-4 shrink-0" />
            {x.whips.action}
          </a>
        </section>
      </div>
    </section>
  );
}
