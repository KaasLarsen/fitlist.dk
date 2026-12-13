"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  CALORIE_INTENSITIES,
  CALORIE_MACHINES,
  estimateKcal,
  type CalorieIntensityId,
  type CalorieMachineId,
} from "@/lib/calories";

export function CalorieCalculator() {
  const [machineId, setMachineId] = useState<CalorieMachineId>("loebebaand");
  const [intensityId, setIntensityId] = useState<CalorieIntensityId>("moderat");
  const [weight, setWeight] = useState("80");
  const [minutes, setMinutes] = useState("30");

  const machine = CALORIE_MACHINES.find((item) => item.id === machineId)!;
  const kcal = useMemo(
    () =>
      estimateKcal(
        machineId,
        intensityId,
        Number(weight),
        Number(minutes),
      ),
    [machineId, intensityId, weight, minutes],
  );

  return (
    <form
      className="mt-10 grid gap-8 border border-border bg-surface p-5 sm:p-8"
      onSubmit={(event) => event.preventDefault()}
    >
      <fieldset>
        <legend className="font-display text-xs font-medium uppercase tracking-[0.16em] text-muted">
          Maskine
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {CALORIE_MACHINES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === machineId}
              onClick={() => setMachineId(item.id)}
              className={`border px-4 py-2 font-display text-sm uppercase tracking-wide transition-colors ${
                item.id === machineId
                  ? "border-accent bg-accent text-accent-fg"
                  : "border-border text-foreground hover:border-accent/40"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-xs font-medium uppercase tracking-[0.16em] text-muted">
          Intensitet
        </legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {CALORIE_INTENSITIES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === intensityId}
              onClick={() => setIntensityId(item.id)}
              className={`border px-4 py-4 text-left transition-colors ${
                item.id === intensityId
                  ? "border-accent"
                  : "border-border hover:border-accent/40"
              }`}
            >
              <span className="font-display text-sm uppercase tracking-wide text-foreground">
                {item.label}
              </span>
              <span className="mt-1 block text-sm text-muted">{item.description}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="font-display text-xs font-medium uppercase tracking-[0.16em] text-muted">
            Vægt (kg)
          </span>
          <input
            type="number"
            inputMode="decimal"
            min={40}
            max={200}
            value={weight}
            onChange={(event) => setWeight(event.target.value)}
            className="mt-2 w-full border border-border bg-background px-4 py-3 text-foreground outline-none focus:border-accent"
          />
        </label>
        <label className="block">
          <span className="font-display text-xs font-medium uppercase tracking-[0.16em] text-muted">
            Minutter
          </span>
          <input
            type="number"
            inputMode="numeric"
            min={5}
            max={180}
            value={minutes}
            onChange={(event) => setMinutes(event.target.value)}
            className="mt-2 w-full border border-border bg-background px-4 py-3 text-foreground outline-none focus:border-accent"
          />
        </label>
      </div>

      <div>
        {kcal != null ? (
          <p className="font-display text-4xl font-semibold tabular-nums text-foreground">
            Ca. {kcal} kcal
          </p>
        ) : (
          <p className="font-display text-lg uppercase tracking-wide text-foreground">
            Angiv 40–200 kg og 5–180 minutter
          </p>
        )}
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
          Et vejledende estimat ud fra MET-værdier, vægt og tid. Det er ikke en
          måling fra maskinen, og det er ikke et råd om kost eller sundhed.
          Displayet på din maskine kan vise noget andet.
        </p>
        <Link
          href={machine.href}
          className="mt-5 inline-flex font-display text-xs font-medium uppercase tracking-[0.16em] text-accent transition-colors hover:text-accent-dim"
        >
          {machine.guideLabel} →
        </Link>
      </div>
    </form>
  );
}
