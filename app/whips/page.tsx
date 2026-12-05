import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Send } from "lucide-react";
import { SITE } from "@/lib/site";

const description = "Cars, bikes and ATVs in short edits by Vlad Kuzmenko. Watch a few favorites and follow Whips on Telegram.";
const poster = "/whips/dust-follows.webp";

const clips = [
  { title: "Dust Follows", detail: "Three seconds of off-road action.", url: "https://www.instagram.com/reel/Dgk4Z59RVpS/" },
  { title: "Before Dark", detail: "A ride from sunset into the night.", url: "https://www.instagram.com/reel/Dgjvz86MsKR/" },
  { title: "Still Brought Flowers", detail: "Red roses. A motorcycle. No trunk.", url: "https://www.instagram.com/reel/DghtZaiMP3w/" },
];

export const metadata: Metadata = {
  title: { absolute: "Vlad Kuzmenko Whips" },
  description,
  alternates: { canonical: "/whips" },
  openGraph: {
    title: "Vlad Kuzmenko Whips",
    description,
    type: "website",
    url: `${SITE.url}/whips`,
    images: [{ url: poster, width: 840, height: 1494, alt: "An ATV turns through a cloud of dust" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vlad Kuzmenko Whips",
    description,
    images: [poster],
  },
};

export default function WhipsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Link href="/" className="text-sm font-semibold text-zinc-200 hover:text-amber-200">
          Vlad Kuzmenko
        </Link>
        <a href={SITE.socials.youtube} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-zinc-300 hover:text-amber-200">
          YouTube <ArrowUpRight aria-hidden="true" size={14} />
        </a>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-8">
        <section className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(ellipse_at_top_left,rgba(251,191,36,0.12),transparent_65%)] p-5 sm:p-8 lg:grid-cols-[1fr_0.78fr] lg:gap-16 lg:p-12">
          <div className="py-2 lg:py-12">
            <h1 className="text-5xl font-semibold leading-none tracking-tight text-white sm:text-6xl lg:text-7xl">
              Vlad Kuzmenko <span className="text-amber-200">Whips</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-zinc-300 sm:text-lg">
              Cars, bikes and ATVs. Short edits from the road and off it.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={SITE.socials.telegramWhipsWebsite}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber-200 px-5 text-sm font-semibold text-zinc-950 hover:bg-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
              >
                <Send aria-hidden="true" size={17} /> Join Whips on Telegram
              </a>
              <a href="#clips" className="inline-flex min-h-11 items-center gap-1.5 text-sm text-zinc-300 hover:text-white">
                Watch clips <ArrowDown aria-hidden="true" size={15} />
              </a>
            </div>
          </div>
          <a
            href={clips[0].url}
            aria-label="Watch Dust Follows on Instagram"
            className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-900 ring-1 ring-white/10 lg:max-h-[32rem]"
          >
            <Image
              src={poster}
              alt="Vlad turns a red ATV through a cloud of dust"
              fill
              priority
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 80vw, 430px"
              className="object-cover object-[50%_42%]"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-zinc-950/85 px-3 py-2 text-xs font-medium text-white group-hover:bg-zinc-950">
              Watch on Instagram <ArrowUpRight aria-hidden="true" size={13} />
            </span>
          </a>
        </section>

        <section id="clips" className="mt-9 scroll-mt-6" aria-labelledby="whips-clips">
          <h2 id="whips-clips" className="text-xl font-semibold text-zinc-100">Start with these</h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {clips.map((clip) => (
              <li key={clip.title}>
                <a href={clip.url} className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 hover:border-amber-200/50">
                  <span>
                    <span className="block font-medium text-zinc-100">{clip.title}</span>
                    <span className="mt-1 block text-sm text-zinc-400">{clip.detail}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-amber-200" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
