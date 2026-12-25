import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const steps = [
  {
    n: "01",
    title: "Answer twelve questions",
    desc: "Short symptom checkboxes and optional vitals like temperature.",
  },
  {
    n: "02",
    title: "See the distribution",
    desc: "A trained classifier returns probabilities across candidate conditions with a triage suggestion.",
  },
  {
    n: "03",
    title: "Save your report",
    desc: "Download a PDF, share it with your doctor, or review it later. Your session is anonymous.",
  },
]

const example = [
  { name: "Malaria", chance: 62 },
  { name: "Typhoid", chance: 21 },
  { name: "Flu", chance: 11 },
  { name: "Something else", chance: 6 },
]

function ExampleResult() {
  return (
    <figure className="rounded-2xl bg-[#063b36] p-7 text-white sm:p-9">
      <figcaption className="text-white/75">Example result: fever, chills and headache for two days</figcaption>
      <ul className="mt-7 space-y-5">
        {example.map((condition, index) => (
          <li key={condition.name}>
            <div className="flex items-baseline justify-between">
              <span className={index === 0 ? "text-3xl font-bold" : "text-lg"}>{condition.name}</span>
              <span className={`tabular-nums ${index === 0 ? "text-3xl font-bold" : "text-lg"}`}>{condition.chance}%</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-white/15" aria-hidden>
              <div
                className={`h-full rounded-full ${index === 0 ? "bg-[#ffb86b]" : "bg-white/60"}`}
                style={{ width: `${condition.chance}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 rounded-lg bg-[#ffb86b] px-4 py-3 font-semibold text-[#063b36]">Get a malaria test today</p>
    </figure>
  )
}

export function Hero() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:pb-28 lg:pt-20">
        <div>
        <h1 className="text-6xl font-bold leading-[0.98] tracking-tight sm:text-7xl">
          From symptoms<br />to clarity.
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
          Answer twelve short questions. Soma shows how likely each condition is and
          what to do next, in under two minutes. It does not replace a doctor.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/check">
              Start check
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/about">How it works</Link>
          </Button>
        </div>
        </div>
        <ExampleResult />
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <span className="label-eyebrow">The flow</span>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Three steps, no account.
          </h2>

          <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
            {steps.map((s) => (
              <div key={s.n}>
                <div className="label-eyebrow text-primary">{s.n}</div>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="rounded-lg border border-border p-8 sm:flex sm:items-center sm:justify-between sm:p-10">
            <div className="max-w-lg">
              <span className="label-eyebrow">For clinicians</span>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">
                Review AI predictions and shape the model.
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                The doctor portal shows pending diagnoses so you can approve, correct,
                or annotate them. Access requires a shared key.
              </p>
            </div>
            <Button asChild variant="outline" className="mt-6 shrink-0 sm:mt-0">
              <Link href="/doctor">Open doctor portal</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
