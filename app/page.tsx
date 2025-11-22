"use client";

import React, { useMemo } from "react";
import {
  FiArrowRight as ArrowRight,
  FiCompass as Compass,
  FiFilm as Film,
  FiInbox as Inbox,
  FiCheckCircle as CheckCircle
} from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";
import { Toaster, toast } from "react-hot-toast";

const guideTiles = [
  {
    icon: <Film className="h-6 w-6" aria-hidden />,
    title: "Behind the Render",
    description:
      "Discover how our AI stitches cinematic narratives and selects the perfect highlights from your raw footage.",
    href: "#"
  },
  {
    icon: <Compass className="h-6 w-6" aria-hidden />,
    title: "Explore Inspiration",
    description:
      "Browse curated storyboards, mood boards, and colour palettes to spark ideas while you wait.",
    href: "#"
  },
  {
    icon: <CheckCircle className="h-6 w-6" aria-hidden />,
    title: "Plan Your Launch",
    description:
      "Use our release checklist to coordinate your marketing push the moment your videos land in your inbox.",
    href: "#"
  }
];

const timeline = [
  {
    title: "Upload Complete",
    status: "done",
    description: "Footage verified and queued for stylistic analysis."
  },
  {
    title: "AI Editing Suite",
    status: "active",
    description: "We're compositing scenes, mixing audio, and polishing transitions right now."
  },
  {
    title: "Quality Review",
    status: "pending",
    description: "Our review team signs off before sending everything to your inbox."
  }
];

export default function Page() {
  const status = useMemo(
    () => timeline.find((item) => item.status === "active")?.title ?? "AI Editing Suite",
    []
  );

  const handleNotify = () => {
    toast.success("You’re all set! We’ll nudge you the moment your edits are done.");
  };

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden text-slate-100">
      <Toaster position="bottom-center" />
      <div className="absolute inset-x-0 -top-64 h-[32rem]">
        <div className="mx-auto h-full max-w-5xl rounded-full bg-brand/30 blur-3xl" />
      </div>
      <div className="noise absolute inset-0 opacity-70" aria-hidden />
      <header className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 pb-16 pt-24 sm:pt-32">
        <div className="flex items-center gap-2 text-sm text-brand-foreground/70">
          <span className="rounded-full bg-brand/20 px-3 py-1 font-medium text-brand">
            In Progress
          </span>
          <span className="text-slate-300">We&apos;re polishing your videos right now</span>
        </div>
        <h1 className="text-balance text-4xl font-semibold sm:text-5xl md:text-6xl">
          We’ll email you when your videos are ready — until then, make yourself at home.
        </h1>
        <p className="max-w-3xl text-lg text-slate-300 md:text-xl">
          Your footage is travelling through our AI production pipeline. While we render and refine,
          explore ideas, bookmark resources, and prep your launch plan. Everything here is crafted
          to turn downtime into momentum.
        </p>
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={handleNotify}
            className="group inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            Stay Updated
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </button>
          <Link
            href="#explore"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-brand/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            Jump into the hub
            <Compass />
          </Link>
        </div>
      </header>

      <section className="relative z-10 mx-auto grid w-full max-w-6xl gap-10 px-6 pb-24 md:grid-cols-[1.3fr_1fr] md:items-start">
        <div className="space-y-8 rounded-3xl border border-slate-800 bg-slate-900/60 p-8 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold text-white sm:text-2xl">Production timeline</h2>
            <span className="text-sm text-brand-foreground/70">Current stage · {status}</span>
          </div>
          <ol className="space-y-6">
            {timeline.map((item, index) => (
              <li key={item.title} className="flex items-start gap-4">
                <div className="relative mt-1 flex flex-col items-center">
                  <span
                    className={`flex h-3 w-3 items-center justify-center rounded-full border-2 ${
                      item.status === "done"
                        ? "border-emerald-400 bg-emerald-400/80"
                        : item.status === "active"
                        ? "border-brand bg-brand"
                        : "border-slate-700 bg-slate-900"
                    }`}
                  />
                  {index !== timeline.length - 1 && (
                    <span className="mt-1 block grow border-l border-dashed border-slate-700/80" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white">{item.title}</h3>
                  <p className="text-sm text-slate-300">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <Inbox className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Inbox heads-up</h3>
                <p className="text-sm text-slate-300">
                  Delivery ETA lands under two hours. Look out for subject line{" "}
                  <span className="font-semibold text-brand-foreground">“Your Lumina Clips drop”</span>.
                </p>
              </div>
            </div>
          </div>
        </div>

        <aside
          id="explore"
          className="space-y-6 rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/70 to-slate-950/80 p-8 backdrop-blur-xl"
        >
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.2em] text-brand/70">Explore</p>
            <h2 className="text-2xl font-semibold text-white">While you wait</h2>
            <p className="text-sm text-slate-300">
              Dive into guides tailored to get the most from your launch.
            </p>
          </div>
          <div className="space-y-5">
            {guideTiles.map((guide) => (
              <div
                key={guide.title}
                className="group flex gap-4 rounded-2xl border border-slate-800/80 bg-slate-950/70 p-5 transition-shadow transition-transform hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-glow"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  {guide.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">{guide.title}</h3>
                  <p className="text-sm text-slate-300">{guide.description}</p>
                  <Link
                    href={guide.href}
                    className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:text-brand-foreground"
                  >
                    Explore now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-800/70 bg-slate-900/60">
            <div className="relative h-40 w-full">
              <Image
                src="https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=80"
                alt="Creative studio workspace with video editing tools"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 320px, 100vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
            </div>
            <div className="space-y-3 p-6">
              <h3 className="text-lg font-semibold text-white">Creator’s Friday Drop</h3>
              <p className="text-sm text-slate-300">
                Weekly creative prompts, templates, and trend breakdowns — curated by the Lumina
                team and delivered every Friday.
              </p>
              <form
                className="flex flex-col gap-3 sm:flex-row"
                onSubmit={(event) => {
                  event.preventDefault();
                  handleNotify();
                }}
              >
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-full border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/50"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground transition hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  Subscribe
                </button>
              </form>
            </div>
            </div>
        </aside>
      </section>

      <footer className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 text-sm text-slate-400">
        <div className="flex flex-col gap-4 rounded-3xl border border-slate-800/60 bg-slate-950/80 px-6 py-8 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-brand-foreground/80 text-xs uppercase tracking-[0.2em]">
              Lumina Clips Studio
            </p>
            <p className="text-slate-300">
              Stay curious. Your edits are on the way, and the spotlight is yours.
            </p>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <Link href="#" className="hover:text-white">
              Status
            </Link>
            <Link href="#" className="hover:text-white">
              Help center
            </Link>
            <Link href="#" className="hover:text-white">
              Community
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
