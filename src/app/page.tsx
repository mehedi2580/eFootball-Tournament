import Link from "next/link";
import { Trophy, Users, BarChart3, ShieldCheck, Swords } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";

async function getStats() {
  try {
    const [tournaments, players, matches, goals] = await Promise.all([
      prisma.tournament.count(),
      prisma.participant.count(),
      prisma.match.count({ where: { status: "COMPLETED" } }),
      prisma.match.aggregate({
        _sum: { participant1Score: true, participant2Score: true },
        where: { status: "COMPLETED" },
      }),
    ]);
    return {
      tournaments,
      players,
      matches,
      goals: (goals._sum.participant1Score ?? 0) + (goals._sum.participant2Score ?? 0),
    };
  } catch {
    return null;
  }
}

const features = [
  {
    icon: Users,
    title: "Random FIFA-style groups",
    description: "Add participants, randomize into groups, and lock them in when you're ready",
  },
  {
    icon: BarChart3,
    title: "Automatic standings & goals",
    description: "Enter a score and standings, points, and top scorers recalculate instantly",
  },
  {
    icon: Swords,
    title: "Knockout brackets",
    description:
      "Top two from each group qualify with proper seeding and byes — all the way to the final",
  },
  {
    icon: ShieldCheck,
    title: "Share with a code",
    description: "Every tournament gets a short code like EFO-8K4P2 — no account needed to follow it",
  },
];

const steps = [
  {
    number: "01",
    title: "Create your tournament",
    description: "Name it, set the player count and group size — your code is ready in seconds",
  },
  {
    number: "02",
    title: "Play the group stage",
    description: "Randomize groups, lock them in, and enter scores as matches are played",
  },
  {
    number: "03",
    title: "Crown the champion",
    description: "Generate the knockout bracket round by round until one player lifts the trophy",
  },
];

/* Sample data for the hero product preview — shows what the product does,
   it is not live tournament data. The stat strip above it is real. */
const previewStandings = [
  { name: "Arif", p: 3, w: 2, d: 1, l: 0, pts: 7 },
  { name: "Tanvir", p: 3, w: 2, d: 0, l: 1, pts: 6 },
  { name: "Sakib", p: 3, w: 1, d: 1, l: 1, pts: 4 },
  { name: "Nabil", p: 3, w: 0, d: 0, l: 3, pts: 0 },
];

const previewBracket: { round: string; matches: [string, string, string][] }[] = [
  {
    round: "Quarter-finals",
    matches: [
      ["Arif", "Rifat", "2–1"],
      ["Sakib", "Tanvir", "0–1"],
      ["Nabil", "Hasan", "3–2"],
      ["Fahim", "Imran", "2–0"],
    ],
  },
  {
    round: "Semi-finals",
    matches: [
      ["Arif", "Tanvir", "2–0"],
      ["Nabil", "Fahim", "1–2"],
    ],
  },
  {
    round: "Final",
    matches: [["Arif", "Fahim", "3–1"]],
  },
];

function ScoreChip({ home, away, score }: { home: string; away: string; score: string }) {
  const [homeScore, awayScore] = score.split("–").map(Number);
  return (
    <div className="flex items-center justify-between gap-2 rounded-sm bg-white/5 px-2.5 py-1.5 text-xs">
      <span className="min-w-0 truncate">
        <span className={homeScore > awayScore ? "text-white" : "text-white/50"}>{home}</span>
        <span className="text-white/30" aria-hidden="true"> · </span>
        <span className={awayScore > homeScore ? "text-white" : "text-white/50"}>{away}</span>
      </span>
      <span className="shrink-0 font-mono tabular-nums text-white">{score}</span>
    </div>
  );
}

function HeroPreview() {
  return (
    <div className="rounded-lg border border-white/10 bg-navy-soft p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-medium text-white">
          Group A
          <span className="rounded-sm bg-white/10 px-2 py-0.5 font-mono text-xs text-white/80">
            EFO-8K4P2
          </span>
        </p>
        <p className="text-xs text-white/60">Sample preview</p>
      </div>

      <table className="mt-3 w-full text-xs">
        <caption className="sr-only">Sample group standings</caption>
        <thead>
          <tr className="border-b border-white/10 text-left text-white/60">
            <th scope="col" className="py-1.5 pr-2 font-medium">#</th>
            <th scope="col" className="py-1.5 pr-2 font-medium">Player</th>
            <th scope="col" className="py-1.5 text-center font-medium">P</th>
            <th scope="col" className="py-1.5 text-center font-medium">W</th>
            <th scope="col" className="py-1.5 text-center font-medium">D</th>
            <th scope="col" className="py-1.5 text-center font-medium">L</th>
            <th scope="col" className="py-1.5 text-center font-medium">Pts</th>
          </tr>
        </thead>
        <tbody>
          {previewStandings.map((r, i) => (
            <tr key={r.name} className="border-b border-white/5 last:border-0">
              <td className="py-1.5 pr-2 text-white/60">{i + 1}</td>
              <td className={`py-1.5 pr-2 font-medium ${i < 2 ? "text-white" : "text-white/60"}`}>
                {r.name}
              </td>
              <td className="py-1.5 text-center font-mono tabular-nums text-white/60">{r.p}</td>
              <td className="py-1.5 text-center font-mono tabular-nums text-white/60">{r.w}</td>
              <td className="py-1.5 text-center font-mono tabular-nums text-white/60">{r.d}</td>
              <td className="py-1.5 text-center font-mono tabular-nums text-white/60">{r.l}</td>
              <td className="py-1.5 text-center font-mono font-medium tabular-nums text-white">
                {r.pts}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4 space-y-3">
        {previewBracket.map((r) => (
          <div key={r.round}>
            <p className="mb-1.5 text-xs font-medium text-white/60">{r.round}</p>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {r.matches.map(([home, away, score]) => (
                <ScoreChip key={`${home}-${away}`} home={home} away={away} score={score} />
              ))}
            </div>
          </div>
        ))}
        <div className="flex items-center gap-2 rounded-sm bg-gold px-2.5 py-2 text-xs font-medium text-navy">
          <Trophy className="h-4 w-4" />
          Champion · Arif
        </div>
      </div>
    </div>
  );
}

export default async function HomePage() {
  const stats = await getStats();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        {/* Hero */}
        <section className="container-app pt-6 sm:pt-10">
          <div className="relative overflow-hidden rounded-xl bg-navy px-6 py-12 sm:px-12 sm:py-16">
            {/* Pitch-line decoration */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.05]"
              viewBox="0 0 800 500"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <rect x="10" y="10" width="780" height="480" rx="4" stroke="currentColor" strokeWidth="2" />
              <line x1="400" y1="10" x2="400" y2="490" stroke="currentColor" strokeWidth="2" />
              <circle cx="400" cy="250" r="70" stroke="currentColor" strokeWidth="2" />
              <circle cx="400" cy="250" r="4" fill="currentColor" />
              <rect x="10" y="150" width="110" height="200" stroke="currentColor" strokeWidth="2" />
              <rect x="680" y="150" width="110" height="200" stroke="currentColor" strokeWidth="2" />
            </svg>

            <div className="relative grid items-center gap-10 lg:grid-cols-[5fr_6fr]">
              <div>
                <h1 className="animate-fade-up text-4xl font-medium leading-[1.05] tracking-tight text-white sm:text-6xl">
                  Group stages, fixtures and <span className="text-gold-light">brackets</span> for
                  eFootball tournaments
                </h1>
                <p
                  className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
                  style={{ animationDelay: "80ms" }}
                >
                  Create FIFA-style group stages, generate fixtures automatically, and run the
                  knockout bracket through to a champion
                </p>
                <div
                  className="animate-fade-up mt-8 flex flex-wrap items-center gap-3"
                  style={{ animationDelay: "160ms" }}
                >
                  <Link href="/signup">
                    <Button size="lg">Create a Tournament</Button>
                  </Link>
                  <Link href="/tournaments">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                    >
                      Find a Tournament
                    </Button>
                  </Link>
                </div>

                {stats && (
                  <div
                    className="animate-fade-up mt-10 grid max-w-md grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:max-w-none"
                    style={{ animationDelay: "240ms" }}
                  >
                    {[
                      { value: stats.tournaments, label: "Tournaments" },
                      { value: stats.players, label: "Players" },
                      { value: stats.matches, label: "Matches played" },
                      { value: stats.goals, label: "Goals scored" },
                    ].map((s) => (
                      <div key={s.label}>
                        <p className="text-2xl font-medium tabular-nums text-white sm:text-3xl">
                          {s.value}
                        </p>
                        <p className="mt-0.5 text-xs text-white/50">{s.label}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="animate-fade-up" style={{ animationDelay: "320ms" }}>
                <HeroPreview />
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="container-app py-16 sm:py-20">
          <Reveal className="mx-auto max-w-xl text-center">
            <p className="text-xs font-medium text-primary">Tournament tools</p>
            <h2 className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">
              From first whistle to champion
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 60} className="h-full">
                <Card className="card-hover h-full">
                  <CardHeader>
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-md bg-muted text-muted-foreground">
                      <f.icon className="h-4 w-4" />
                    </div>
                    <CardTitle>{f.title}</CardTitle>
                    <CardDescription>{f.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="container-app pb-20">
          <Reveal>
            <div className="rounded-xl bg-muted/60 px-6 py-10 sm:px-10">
              <p className="text-xs font-medium text-primary">How it works</p>
              <h2 className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">
                Three steps to kick off
              </h2>
              <div className="mt-8 grid gap-8 sm:grid-cols-3">
                {steps.map((s) => (
                  <div key={s.number}>
                    <p className="font-mono text-3xl font-medium text-primary">{s.number}</p>
                    <h3 className="mt-2 font-medium">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {s.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </div>
  );
}
