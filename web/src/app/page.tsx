import { PromptBlock } from "../components/prompt-block";
import { SectionCard } from "../components/section-card";
import { TimelineCard } from "../components/timeline-card";

const promptText = `A high-quality cinematic 30-second scene set in a wide green farm in rural Bihar. The Incredible Hulk, looking strong and massive, but funny and friendly, walks through the field with a mischievous monkey sitting on his shoulder. The monkey keeps chattering in a Bhojpuri tone while Hulk also speaks Bhojpuri in a deep, funny voice. They both start joking and reacting to the village environment. The monkey suddenly jumps into the crop and pulls out a small tool, showing Hulk how to plough the field. Hulk tries to help but accidentally shakes the ground, creating a humorous moment. Soft golden sunlight, dust in the air, realistic textures, smooth camera movements, cinematic depth of field.`;

const timelineBeats = [
  {
    range: "0-5s",
    description:
      "Golden-hour wide aerial gliding over emerald fields before pushing in toward Hulk striding through crops.",
  },
  {
    range: "5-10s",
    description:
      "Monkey riding Hulk's shoulder chitters in playful Bhojpuri; Hulk grins and fires back a deep, friendly reply.",
  },
  {
    range: "10-15s",
    description:
      "Cut to medium shots capturing their banter with villagers in the background reacting in amusement.",
  },
  {
    range: "15-20s",
    description:
      "Monkey leaps into the crop rows, pulls out a small ploughing tool, beckons Hulk to join the fun.",
  },
  {
    range: "20-25s",
    description:
      "Hulk gently tries to till the soil; the ground rumbles with exaggerated comic timing, camera shakes lightly.",
  },
  {
    range: "25-30s",
    description:
      "Both laugh it off under drifting dust motes; end on a warm two-shot with Bhojpuri punchline and cheerful fade-out.",
  },
];

const visualNotes = [
  "Soft, diffused golden sunlight with subtle volumetric dust for warmth.",
  "Lush rural Bihar farmlands: tall crops, distant palm silhouettes, earthy textures.",
  "Cinematic depth of field with gentle lens flares and handheld micro shake during comedic beat.",
];

const performanceNotes = [
  "Monkey voice: fast, chatty Bhojpuri slang with playful teasing energy.",
  "Hulk voice: deep but jovial Bhojpuri, friendly pauses and big expressive laughter.",
  "Keep character chemistry affectionate; highlight body language syncing with dialogue rhythm.",
];

const technicalNotes = [
  "Recommend 24fps render with filmic motion blur and subtle grain for realism.",
  "Use smooth dolly or gimbal moves transitioning into a light handheld bounce during the gag.",
  "Layer spatial farm ambience (birds, distant chatter) under lively Bhojpuri folk-inspired score.",
];

const culturalFlair = [
  "Include colorful gamcha cloths or bullock carts in the background for authentic village flavor.",
  'Mix Bhojpuri catchphrases like "Ka ho, Hulkwa!" or "Aisan ka kari?" for comedic punch.',
  "Add a quick returning smile or namaste to nearby farmers reacting to the duo's antics.",
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-200 via-lime-100 to-amber-100 font-sans text-emerald-950 dark:from-emerald-950 dark:via-emerald-900 dark:to-amber-900">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_120%_at_80%_0%,rgba(255,255,255,0.6)_0%,rgba(255,255,255,0)_60%)] opacity-80 dark:bg-[radial-gradient(120%_120%_at_50%_-10%,rgba(56,189,248,0.25)_0%,rgba(0,0,0,0)_70%)]" />
      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-16 md:px-12 md:py-24">
        <header className="flex flex-col gap-6 rounded-3xl border border-white/30 bg-white/70 p-8 shadow-2xl shadow-emerald-900/20 backdrop-blur-xl dark:border-white/10 dark:bg-emerald-950/40">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-800 dark:text-emerald-200">
            <span className="rounded-full bg-emerald-200/80 px-4 py-1 dark:bg-emerald-800/60">
              Bhojpuri Cinematic Prompt Lab
            </span>
            <span className="rounded-full bg-white/70 px-4 py-1 dark:bg-emerald-900/60">
              Hulk x Monkey Special
            </span>
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-[650] tracking-tight text-emerald-950 drop-shadow-sm dark:text-emerald-50 md:text-5xl">
              Rural Bihar Comedy Adventure - Hulk & Bandar, 30 Seconds of Bhojpuri Fun
            </h1>
            <p className="max-w-2xl text-lg leading-7 text-emerald-900/80 dark:text-emerald-100/80 md:text-xl md:leading-8">
              Deliver a clean, cinematic render that honors Bhojpuri flair while keeping Hulk charming and the monkey adorably chaotic. Use the crafted prompt, timeline, and direction cards below to guide your favorite AI video tool.
            </p>
          </div>
          <dl className="grid gap-4 text-sm text-emerald-900 dark:text-emerald-100 sm:grid-cols-3">
            <div className="flex flex-col gap-1 rounded-2xl bg-white/80 p-4 shadow dark:bg-emerald-900/60">
              <dt className="text-xs font-medium uppercase text-emerald-600 dark:text-emerald-200">
                Runtime
              </dt>
              <dd className="text-lg font-semibold">30 seconds</dd>
            </div>
            <div className="flex flex-col gap-1 rounded-2xl bg-white/80 p-4 shadow dark:bg-emerald-900/60">
              <dt className="text-xs font-medium uppercase text-emerald-600 dark:text-emerald-200">
                Setting
              </dt>
              <dd className="text-lg font-semibold">Wide green farm, rural Bihar</dd>
            </div>
            <div className="flex flex-col gap-1 rounded-2xl bg-white/80 p-4 shadow dark:bg-emerald-900/60">
              <dt className="text-xs font-medium uppercase text-emerald-600 dark:text-emerald-200">
                Tone
              </dt>
              <dd className="text-lg font-semibold">Funny, warm, cinematic</dd>
            </div>
          </dl>
        </header>

        <PromptBlock prompt={promptText} />

        <TimelineCard beats={timelineBeats} />

        <section className="grid gap-6 md:grid-cols-2">
          <SectionCard title="Visual Direction" items={visualNotes} />
          <SectionCard title="Performance & Dialogue" items={performanceNotes} />
        </section>

        <section className="grid gap-6 md:grid-cols-[2fr_1fr]">
          <SectionCard title="Technical Touches" items={technicalNotes} />
          <SectionCard title="Cultural Flair" items={culturalFlair} />
        </section>

        <footer className="rounded-3xl border border-white/20 bg-white/70 p-8 text-sm text-emerald-900 shadow-2xl shadow-emerald-900/20 backdrop-blur-xl dark:border-white/10 dark:bg-emerald-950/50 dark:text-emerald-100 md:text-base">
          <p>
            Tip: Pair this prompt with your preferred text-to-video model (Luma Dream Machine, Runway, Pika, etc.) and feed the timeline beats as keyframes or storyboard instructions. Layer Bhojpuri dialogue in post for the best comedic timing.
          </p>
        </footer>
      </main>
    </div>
  );
}
