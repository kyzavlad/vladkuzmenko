import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RequestDialog } from "@/components/ui/request-dialog";

const MEDIA = "/portfolio/video-editing";

const COPY = {
  en: {
    title: "Video editing",
    intro: "Short videos for brands and social ads. For each project I developed the story, shot and assembled the footage, and edited the complete video.",
    discuss: "Discuss a video",
    request: "Tell me about your footage, audience and where the video will run.",
    submit: "Send project details",
    garage: {
      title: "GARAGE automotive edit",
      description: "Detail shots, layered frames and cuts timed to the soundtrack. Edited for vertical viewing.",
    },
    wlm: {
      title: "WLM flooring ad",
      description: "An edit that takes homeowners from installation to the finished room, then to the enquiry prompt.",
    },
  },
  ua: {
    title: "Відеомонтаж",
    intro: "Короткі відео для брендів і реклами в соцмережах. Для кожного проєкту я розробив сценарій, відзняв і зібрав матеріали та виконав повний монтаж.",
    discuss: "Обговорити відео",
    request: "Розкажіть про вихідні матеріали, аудиторію та майданчик для публікації.",
    submit: "Надіслати опис проєкту",
    garage: {
      title: "Автомобільний ролик GARAGE",
      description: "Крупні плани, поєднання кадрів в одному екрані та склейки в ритмі музики. Монтаж для вертикального перегляду.",
    },
    wlm: {
      title: "Реклама підлогових покриттів WLM",
      description: "Монтаж показує укладання підлоги й готову кімнату, а у фіналі пропонує залишити заявку.",
    },
  },
  ru: {
    title: "Видеомонтаж",
    intro: "Короткие видео для брендов и рекламы в соцсетях. Для каждого проекта я продумал сценарий, снял и собрал материалы и выполнил полный монтаж.",
    discuss: "Обсудить видео",
    request: "Расскажите об исходниках, аудитории и площадке для публикации.",
    submit: "Отправить описание проекта",
    garage: {
      title: "Автомобильный ролик GARAGE",
      description: "Крупные планы, совмещение кадров в одном экране и склейки в ритме музыки. Монтаж для вертикального просмотра.",
    },
    wlm: {
      title: "Реклама напольных покрытий WLM",
      description: "Монтаж показывает укладку пола и готовую комнату, а в финале предлагает оставить заявку.",
    },
  },
} as const;

const CLIPS = ["garage", "wlm"] as const;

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

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {CLIPS.map((clip) => (
            <article key={clip} className="rounded-2xl border border-white/10 bg-[#0e0e0e] p-4 sm:p-6">
              <video
                className="mx-auto block aspect-[9/16] w-full max-w-[19rem] rounded-xl bg-black object-contain"
                aria-label={copy[clip].title}
                controls
                playsInline
                preload="none"
                poster={`${MEDIA}/${clip}.webp`}
              >
                <source src={`${MEDIA}/${clip}.mp4`} type="video/mp4" />
              </video>
              <h3 className="mt-5 text-lg font-semibold text-white">{copy[clip].title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-300">{copy[clip].description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
