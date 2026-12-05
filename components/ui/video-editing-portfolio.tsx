import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RequestDialog } from "@/components/ui/request-dialog";

const MEDIA = "/portfolio/video-editing";

const COPY = {
  en: {
    title: "Video editing",
    intro: "Video production for brands, social campaigns and product demos. I develop the script, shoot or capture the footage, assemble the material and handle the full edit.",
    variants: "More edits from this project",
    discuss: "Discuss a video",
    request: "Tell me about your footage, audience and where the video will run.",
    submit: "Send project details",
    garage: {
      title: "GARAGE automotive edit",
      description: "Bodywork and lighting details set to music, with a vertical edit and two widescreen cuts.",
      variants: ["Widescreen cut with a Porsche close-up", "Widescreen cut with the showroom end card"],
    },
    wlm: {
      title: "WLM flooring ad",
      description: "Three vertical ads for a flooring campaign, each with a different opening, installation footage and a call to get a quote.",
      variants: ["Flooring for rental turnovers", "Flooring for new homeowners"],
    },
    automation: {
      title: "AI automation services promo",
      description: "A promotional edit combining voiceover, motion graphics and screen footage to introduce the service.",
    },
    "creative-0305": {
      title: "AI phone receptionist demo",
      description: "A subtitled product walkthrough showing how a voice assistant handles a dental appointment.",
    },
  },
  ua: {
    title: "Відеомонтаж",
    intro: "Відео для брендів, реклами в соцмережах і демонстрації продуктів. Розробляю сценарій, знімаю або записую екран, збираю матеріали й виконую повний монтаж.",
    variants: "Інші версії цього проєкту",
    discuss: "Обговорити відео",
    request: "Розкажіть про вихідні матеріали, аудиторію та майданчик для публікації.",
    submit: "Надіслати опис проєкту",
    garage: {
      title: "Автомобільний ролик GARAGE",
      description: "Деталі кузова й світла в ритмі музики. Один вертикальний ролик і дві широкоформатні версії.",
      variants: ["Широкоформатна версія з крупним планом Porsche", "Широкоформатна версія з фінальним кадром автосалону"],
    },
    wlm: {
      title: "Реклама підлогових покриттів WLM",
      description: "Три вертикальні ролики для однієї рекламної кампанії. Різні вступи, кадри укладання підлоги й запрошення залишити заявку.",
      variants: ["Покриття для орендного житла", "Покриття для нових власників житла"],
    },
    automation: {
      title: "Проморолик послуг з ШІ-автоматизації",
      description: "Озвучення, анімована графіка й запис екрана пояснюють, які завдання можна автоматизувати.",
    },
    "creative-0305": {
      title: "Демонстрація голосового ШІ-асистента",
      description: "Відео з субтитрами показує, як асистент приймає дзвінок і допомагає записатися до стоматолога.",
    },
  },
  ru: {
    title: "Видеомонтаж",
    intro: "Видео для брендов, рекламы в соцсетях и демонстрации продуктов. Продумываю сценарий, снимаю или записываю экран, собираю материалы и выполняю полный монтаж.",
    variants: "Другие версии этого проекта",
    discuss: "Обсудить видео",
    request: "Расскажите об исходниках, аудитории и площадке для публикации.",
    submit: "Отправить описание проекта",
    garage: {
      title: "Автомобильный ролик GARAGE",
      description: "Детали кузова и света в ритме музыки. Один вертикальный ролик и две широкоформатные версии.",
      variants: ["Широкоформатная версия с крупным планом Porsche", "Широкоформатная версия с финальным кадром автосалона"],
    },
    wlm: {
      title: "Реклама напольных покрытий WLM",
      description: "Три вертикальных ролика для одной рекламной кампании. Разные вступления, кадры укладки пола и приглашение оставить заявку.",
      variants: ["Напольное покрытие для арендного жилья", "Напольное покрытие для новых владельцев жилья"],
    },
    automation: {
      title: "Проморолик услуг по ИИ-автоматизации",
      description: "Озвучка, анимированная графика и запись экрана показывают, какие задачи можно автоматизировать.",
    },
    "creative-0305": {
      title: "Демонстрация голосового ИИ-ассистента",
      description: "Видео с субтитрами показывает, как ассистент принимает звонок и помогает записаться к стоматологу.",
    },
  },
} as const;

const PROJECTS = [
  { clip: "garage", orientation: "portrait", variants: ["garage-2", "garage-3"], variantOrientation: "landscape" },
  { clip: "wlm", orientation: "portrait", variants: ["wlm-2", "wlm-3"], variantOrientation: "portrait" },
  { clip: "automation", orientation: "landscape", variants: [], variantOrientation: "landscape" },
  { clip: "creative-0305", orientation: "landscape", variants: [], variantOrientation: "landscape" },
] as const;

function PortfolioPlayer({ clip, title, orientation }: {
  clip: string;
  title: string;
  orientation: "portrait" | "landscape";
}) {
  const size = orientation === "portrait" ? "aspect-[9/16] max-w-[19rem]" : "aspect-video";
  return (
    <video
      className={`mx-auto block w-full rounded-xl bg-black object-contain ${size}`}
      aria-label={title}
      controls
      playsInline
      preload="none"
      poster={`${MEDIA}/${clip}.webp`}
    >
      <source src={`${MEDIA}/${clip}.mp4`} type="video/mp4" />
    </video>
  );
}

export function VideoEditingPortfolio({ locale, route }: { locale: keyof typeof COPY; route: string }) {
  const copy = COPY[locale];

  return (
    <section id="video-editing" aria-labelledby="video-editing-title" className="scroll-mt-24 border-t border-white/[.07] bg-[#080808] py-14 sm:py-20">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="video-editing-title" className="text-4xl font-black tracking-tight sm:text-5xl">{copy.title}</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-zinc-300">{copy.intro}</p>
          </div>
          <RequestDialog
            intent="portfolio_request"
            title={copy.discuss}
            description={copy.request}
            submitLabel={copy.submit}
            buttonLabel={copy.discuss}
            showBuildType={false}
            compact
            allowEmailOnly
            context={{ source: "video_editing_portfolio", locale, route }}
          >
            <Button className="premium-button min-h-12 px-6">
              {copy.discuss}
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>
          </RequestDialog>
        </div>

        <div className="mt-8 grid items-start gap-5 md:grid-cols-2">
          {PROJECTS.map(({ clip, orientation, variants, variantOrientation }) => {
            const project = copy[clip];
            return (
              <article key={clip} className="rounded-2xl border border-white/10 bg-[#0e0e0e] p-4 sm:p-6">
                <PortfolioPlayer clip={clip} title={project.title} orientation={orientation} />
                <h3 className="mt-5 text-lg font-semibold text-white">{project.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-300">{project.description}</p>
                {"variants" in project && (
                  <details className="mt-4 border-t border-white/10 pt-3">
                    <summary className="cursor-pointer rounded text-sm font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                      {copy.variants}
                    </summary>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {variants.map((variant, index) => (
                        <figure key={variant}>
                          <PortfolioPlayer clip={variant} title={project.variants[index]} orientation={variantOrientation} />
                          <figcaption className="mt-2 text-sm text-zinc-300">{project.variants[index]}</figcaption>
                        </figure>
                      ))}
                    </div>
                  </details>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
