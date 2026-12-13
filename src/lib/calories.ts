export const CALORIE_INTENSITIES = [
  { id: "let", label: "Let", description: "Du kan tale i sætninger." },
  { id: "moderat", label: "Moderat", description: "Du kan sige enkelte ord." },
  { id: "haard", label: "Hård", description: "Du kan ikke føre en samtale." },
] as const;

export type CalorieIntensityId = (typeof CALORIE_INTENSITIES)[number]["id"];

export const CALORIE_MACHINES = [
  {
    id: "loebebaand",
    label: "Løbebånd",
    href: "/guides/bedste-loebebaand-2026",
    guideLabel: "Bedste løbebånd 2026",
    met: { let: 5, moderat: 8, haard: 11 },
  },
  {
    id: "romaskine",
    label: "Romaskine",
    href: "/guides/bedste-romaskine-2026",
    guideLabel: "Bedste romaskine 2026",
    met: { let: 4.8, moderat: 7, haard: 8.5 },
  },
  {
    id: "spinning",
    label: "Spinningcykel",
    href: "/guides/bedste-spinningcykel-2026",
    guideLabel: "Bedste spinningcykel 2026",
    met: { let: 6.8, moderat: 8.8, haard: 11 },
  },
  {
    id: "airbike",
    label: "Airbike",
    href: "/guides/bedste-airbike-2026",
    guideLabel: "Bedste airbike 2026",
    met: { let: 8, moderat: 10, haard: 12.5 },
  },
  {
    id: "crosstrainer",
    label: "Crosstrainer",
    href: "/guides/bedste-crosstrainer-2026",
    guideLabel: "Bedste crosstrainer 2026",
    met: { let: 5, moderat: 6, haard: 8 },
  },
] as const;

export type CalorieMachineId = (typeof CALORIE_MACHINES)[number]["id"];

/** Vejledende kcal ud fra MET × kropsvægt × timer. Ikke en måling. */
export function estimateKcal(
  machineId: CalorieMachineId,
  intensityId: CalorieIntensityId,
  weightKg: number,
  minutes: number,
): number | null {
  if (!Number.isFinite(weightKg) || !Number.isFinite(minutes)) return null;
  if (weightKg < 40 || weightKg > 200) return null;
  if (minutes < 5 || minutes > 180) return null;
  const machine = CALORIE_MACHINES.find((item) => item.id === machineId);
  if (!machine) return null;
  const met = machine.met[intensityId];
  return Math.round(met * weightKg * (minutes / 60));
}
