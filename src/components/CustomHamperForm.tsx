"use client";

import { useState } from "react";
import { categories } from "@/data/categories";
import { budgetBands } from "@/lib/budget";
import { messages, whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

const occasions = ["Birthday", "Anniversary", "Festival", "Thank you", "Wedding / engagement", "Just because"];
const budgets = [...budgetBands.map((b) => b.label), "Not sure yet"];
const steps = ["Occasion", "Budget", "Who & when", "Likes", "Review"] as const;

const input =
  "min-h-12 w-full rounded-2xl border-[1.5px] border-claret bg-transparent px-4 py-3 text-[15px] placeholder:text-claret-2";

// Everything stays in the browser. The only output is a prefilled WhatsApp message.
export function CustomHamperForm() {
  const [step, setStep] = useState(0);
  const [occasion, setOccasion] = useState("");
  const [budget, setBudget] = useState("");
  const [recipient, setRecipient] = useState("");
  const [needBy, setNeedBy] = useState("");
  const [likes, setLikes] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [avoid, setAvoid] = useState("");

  const toggleLike = (name: string) =>
    setLikes((l) => (l.includes(name) ? l.filter((x) => x !== name) : [...l, name]));

  const lines = [
    occasion && `Occasion: ${occasion}`,
    budget && `Budget: ${budget}`,
    recipient.trim() && `For: ${recipient.trim()}`,
    needBy.trim() && `Needed by: ${needBy.trim()}`,
    likes.length > 0 && `Would like: ${likes.join(", ")}`,
    notes.trim() && `Ideas: ${notes.trim()}`,
    avoid.trim() && `Please avoid: ${avoid.trim()}`,
  ].filter(Boolean) as string[];
  const link = whatsappLink(messages.custom(lines.length ? lines.join("\n") : "I'd like some ideas."));

  const chip = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-full px-4 text-xs font-semibold tracking-wide uppercase transition-colors ${
      active ? "bg-claret text-cream" : "border-[1.5px] border-claret text-claret hover:bg-sand"
    }`;
  const last = steps.length - 1;
  const btn =
    "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-sm font-semibold tracking-wide transition-colors";

  return (
    <div className="flex flex-col gap-8 rounded-3xl bg-sand p-6 md:p-10">
      <ol className="flex flex-wrap gap-2" aria-label="Progress">
        {steps.map((s, i) => (
          <li
            key={s}
            aria-current={i === step ? "step" : undefined}
            className={`rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase ${
              i === step ? "bg-claret text-cream" : i < step ? "bg-cream text-claret" : "text-claret-2"
            }`}
          >
            {i + 1}. {s}
          </li>
        ))}
      </ol>

      <div className="min-h-[220px]">
        {step === 0 && (
          <fieldset className="flex flex-col gap-4">
            <legend className="mb-4 font-serif text-3xl font-semibold leading-tight md:text-4xl">What&apos;s the occasion?</legend>
            <div className="flex flex-wrap gap-2">
              {occasions.map((o) => (
                <button key={o} type="button" aria-pressed={occasion === o} onClick={() => setOccasion(occasion === o ? "" : o)} className={chip(occasion === o)}>
                  {o}
                </button>
              ))}
            </div>
            <label className="flex max-w-md flex-col gap-1.5 text-sm font-semibold">
              Something else?
              <input className={input} value={occasions.includes(occasion) ? "" : occasion} onChange={(e) => setOccasion(e.target.value)} placeholder="e.g. housewarming" />
            </label>
          </fieldset>
        )}

        {step === 1 && (
          <fieldset className="flex flex-col gap-4">
            <legend className="mb-4 font-serif text-3xl font-semibold leading-tight md:text-4xl">What&apos;s your budget?</legend>
            <div className="flex flex-wrap gap-2">
              {budgets.map((b) => (
                <button key={b} type="button" aria-pressed={budget === b} onClick={() => setBudget(budget === b ? "" : b)} className={chip(budget === b)}>
                  {b}
                </button>
              ))}
            </div>
            <p className="text-sm text-claret-2">Final price is confirmed on WhatsApp.</p>
          </fieldset>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-4">
            <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">Who is it for, and when?</h2>
            <label className="flex max-w-md flex-col gap-1.5 text-sm font-semibold">
              Who is it for?
              <input className={input} value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="e.g. my sister, a colleague" />
            </label>
            <label className="flex max-w-md flex-col gap-1.5 text-sm font-semibold">
              Needed by
              <input className={input} value={needBy} onChange={(e) => setNeedBy(e.target.value)} placeholder="e.g. 12 December" />
            </label>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-4">
            <fieldset className="flex flex-col gap-3">
              <legend className="mb-4 font-serif text-3xl font-semibold leading-tight md:text-4xl">What would they enjoy?</legend>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <button key={c.slug} type="button" aria-pressed={likes.includes(c.name)} onClick={() => toggleLike(c.name)} className={chip(likes.includes(c.name))}>
                    {c.name}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="flex max-w-xl flex-col gap-1.5 text-sm font-semibold">
              Any ideas or favourites?
              <textarea className={input} rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} />
            </label>
            <label className="flex max-w-xl flex-col gap-1.5 text-sm font-semibold">
              Anything to avoid? (allergies, dislikes)
              <input className={input} value={avoid} onChange={(e) => setAvoid(e.target.value)} />
            </label>
          </div>
        )}

        {step === last && (
          <div className="flex flex-col gap-4">
            <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">Ready to send?</h2>
            <p className="text-[15px] leading-relaxed">This is the message that will open in WhatsApp. You can edit it there.</p>
            <pre className="whitespace-pre-wrap rounded-2xl bg-cream p-5 font-sans text-[15px] leading-relaxed">
              {`Hi Shoki! I'd like a custom hamper.\n${lines.length ? lines.join("\n") : "I'd like some ideas."}`}
            </pre>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={() => setStep((s) => s - 1)} disabled={step === 0} className={`${btn} border-[1.5px] border-claret text-claret hover:bg-claret hover:text-cream disabled:invisible`}>
          Back
        </button>
        {step < last ? (
          <button type="button" onClick={() => setStep((s) => s + 1)} className={`${btn} bg-claret text-cream hover:bg-claret-2`}>
            Next
          </button>
        ) : (
          <a href={link} target="_blank" rel="noopener noreferrer" className={`${btn} bg-claret text-cream hover:bg-claret-2`}>
            <WhatsAppIcon /> Send on WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}
