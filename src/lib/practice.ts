/**
 * Pure calculation and assessment logic for the Enterprise FDE Practice playbook.
 * Kept framework-free so formulas and edge cases are independently testable.
 */

export interface PracticeEconomicsInput {
  pods: number;
  peoplePerPod: number;
  monthlyHoursPerPerson: number;
  utilizationPct: number;
  billingRateUsd: number;
  loadedCostPerHourUsd: number;
  directDeliveryExpensesUsd: number;
  fundedCloudAndModelUsd: number;
  otherAttributableCostsUsd: number;
  /** Reimbursed / pass-through costs: shown separately and excluded from contribution margin. */
  passThroughExpensesUsd: number;
}

export interface PracticeEconomicsResult {
  valid: boolean;
  errors: string[];
  availableCapacityHours: number;
  billableHours: number;
  servicesRevenueUsd: number;
  personnelCostUsd: number;
  includedDirectCostsUsd: number;
  totalIncludedCostUsd: number;
  passThroughExpensesUsd: number;
  totalClientInvoiceUsd: number;
  contributionUsd: number;
  contributionMarginPct: number | null;
  breakEvenUtilizationPct: number | null;
  breakEvenFeasible: boolean;
}

export interface SensitivityRow {
  utilizationPct: number;
  servicesRevenueUsd: number;
  contributionUsd: number;
  contributionMarginPct: number | null;
}

export const DEFAULT_PRACTICE_ECONOMICS: PracticeEconomicsInput = {
  pods: 2,
  peoplePerPod: 4,
  monthlyHoursPerPerson: 160,
  utilizationPct: 72,
  billingRateUsd: 210,
  loadedCostPerHourUsd: 110,
  directDeliveryExpensesUsd: 4000,
  fundedCloudAndModelUsd: 3500,
  otherAttributableCostsUsd: 2500,
  passThroughExpensesUsd: 0,
};

/**
 * Computes provider-side practice economics for a monthly operating period.
 * Note: "Contribution" reflects Services Revenue minus Total Included Delivery Cost,
 * not GAAP gross margin or operating profit (corporate G&A and unallocated overhead are excluded).
 * Reimbursed / pass-through expenses are excluded from both revenue and contribution margin.
 */
export function computePracticeEconomics(input: PracticeEconomicsInput): PracticeEconomicsResult {
  const errors: string[] = [];
  const checkNonNeg = (v: number, label: string) => {
    if (!Number.isFinite(v) || v < 0) errors.push(`${label} must be a non-negative number.`);
  };

  checkNonNeg(input.pods, 'Delivery pods');
  checkNonNeg(input.peoplePerPod, 'People per pod');
  checkNonNeg(input.monthlyHoursPerPerson, 'Monthly available hours');
  checkNonNeg(input.billingRateUsd, 'Billing rate');
  checkNonNeg(input.loadedCostPerHourUsd, 'Loaded personnel cost');
  checkNonNeg(input.directDeliveryExpensesUsd, 'Direct delivery expenses');
  checkNonNeg(input.fundedCloudAndModelUsd, 'Practice-funded cloud and model consumption');
  checkNonNeg(input.otherAttributableCostsUsd, 'Other attributable costs');
  checkNonNeg(input.passThroughExpensesUsd, 'Reimbursed / pass-through expenses');

  if (!Number.isFinite(input.utilizationPct) || input.utilizationPct < 0 || input.utilizationPct > 100) {
    errors.push('Billable utilization must be between 0% and 100%.');
  }

  if (errors.length > 0) {
    return {
      valid: false,
      errors,
      availableCapacityHours: 0,
      billableHours: 0,
      servicesRevenueUsd: 0,
      personnelCostUsd: 0,
      includedDirectCostsUsd: 0,
      totalIncludedCostUsd: 0,
      passThroughExpensesUsd: 0,
      totalClientInvoiceUsd: 0,
      contributionUsd: 0,
      contributionMarginPct: null,
      breakEvenUtilizationPct: null,
      breakEvenFeasible: false,
    };
  }

  const availableCapacityHours = input.pods * input.peoplePerPod * input.monthlyHoursPerPerson;
  const billableHours = availableCapacityHours * (input.utilizationPct / 100);
  const servicesRevenueUsd = billableHours * input.billingRateUsd;
  const personnelCostUsd = availableCapacityHours * input.loadedCostPerHourUsd;
  const includedDirectCostsUsd =
    input.directDeliveryExpensesUsd + input.fundedCloudAndModelUsd + input.otherAttributableCostsUsd;
  const totalIncludedCostUsd = personnelCostUsd + includedDirectCostsUsd;
  const contributionUsd = servicesRevenueUsd - totalIncludedCostUsd;
  const contributionMarginPct = servicesRevenueUsd > 0 ? (contributionUsd / servicesRevenueUsd) * 100 : null;
  const totalClientInvoiceUsd = servicesRevenueUsd + input.passThroughExpensesUsd;

  // Break-even utilization: U = totalIncludedCost / (availableCapacity * billingRate)
  const maxRevenue = availableCapacityHours * input.billingRateUsd;
  const breakEvenUtilizationPct = maxRevenue > 0 ? (totalIncludedCostUsd / maxRevenue) * 100 : null;
  const breakEvenFeasible = breakEvenUtilizationPct !== null && breakEvenUtilizationPct <= 100;

  return {
    valid: true,
    errors: [],
    availableCapacityHours,
    billableHours,
    servicesRevenueUsd,
    personnelCostUsd,
    includedDirectCostsUsd,
    totalIncludedCostUsd,
    passThroughExpensesUsd: input.passThroughExpensesUsd,
    totalClientInvoiceUsd,
    contributionUsd,
    contributionMarginPct,
    breakEvenUtilizationPct,
    breakEvenFeasible,
  };
}

export function computeUtilizationSensitivity(
  input: PracticeEconomicsInput,
  levels: number[] = [55, 65, 72, 80, 85],
): SensitivityRow[] {
  return levels.map((utilizationPct) => {
    const res = computePracticeEconomics({ ...input, utilizationPct });
    return {
      utilizationPct,
      servicesRevenueUsd: res.servicesRevenueUsd,
      contributionUsd: res.contributionUsd,
      contributionMarginPct: res.contributionMarginPct,
    };
  });
}

export type ReadinessAnswer = 0 | 1 | 2 | 3 | 'unsure';

export interface ReadinessQuestion {
  id: string;
  text: string;
  /** A critical question caps the band when it is not established. `action` is what to do then. */
  critical?: { action: string };
}

export interface MaturityDimension {
  id: string;
  name: string;
  actionLink: string;
  actionLabel: string;
  nextAction: string;
  questions: ReadinessQuestion[];
}

export const ANSWER_LABELS: [ReadinessAnswer, string][] = [
  [0, 'Not established'],
  [1, 'Partially established'],
  [2, 'Established'],
  [3, 'Established and measured'],
  ['unsure', 'Not sure'],
];

export const READINESS_BANDS = ['Establish foundations', 'Build repeatable capabilities', 'Strengthen and scale', 'Sustain and improve'] as const;
const BAND_FLOORS = [0, 40, 70, 90];
/** Answers with a number needed before an overall band is shown. */
export const MINIMUM_ANSWERED = 12;

export interface ReadinessResult {
  total: number;
  answered: number;
  unsure: number;
  dimensions: { id: string; name: string; scorePct: number | null }[];
  classified: boolean;
  scorePct: number | null;
  band: (typeof READINESS_BANDS)[number] | null;
  /** Why the band is lower than the score alone would give. */
  capReason: string | null;
  criticalRisks: { id: string; text: string; answer: string }[];
  weakest: { id: string; name: string; scorePct: number }[];
  nextActions: { id: string; text: string; link: string; label: string }[];
}

/** Keeps only known answers from a saved value. Null when it is not a saved value at all. */
export function sanitizeReadiness(value: unknown): Record<string, ReadinessAnswer> | null {
  const object = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null);
  const answers = object(object(value)?.answers);
  if (!answers) return null;
  const known = ANSWER_LABELS.map(([v]) => v);
  return Object.fromEntries(Object.entries(answers).filter(([, v]) => known.includes(v as ReadinessAnswer))) as Record<string, ReadinessAnswer>;
}

/**
 * Deterministic readiness scoring. "Not sure" never counts as a capability, and a high score
 * cannot hide a critical question that is missing.
 */
export function computeReadiness(dimensions: MaturityDimension[], answers: Record<string, ReadinessAnswer>): ReadinessResult {
  const questions = dimensions.flatMap((d) => d.questions.map((q) => ({ ...q, dimension: d })));
  const scored = dimensions.map((d) => {
    const values = d.questions.map((q) => answers[q.id]).filter((v): v is 0 | 1 | 2 | 3 => typeof v === 'number');
    const raw = values.length ? (values.reduce<number>((sum, v) => sum + v, 0) / (values.length * 3)) * 100 : null;
    return { id: d.id, name: d.name, raw };
  });
  const answered = questions.filter((q) => typeof answers[q.id] === 'number').length;
  const unsure = questions.filter((q) => answers[q.id] === 'unsure').length;
  const classified = answered >= MINIMUM_ANSWERED && scored.every((d) => d.raw !== null);

  const risky = questions.filter((q) => q.critical && (answers[q.id] === 0 || answers[q.id] === 'unsure'));
  const criticalRisks = risky.map((q) => ({ id: q.id, text: q.text, answer: answers[q.id] === 0 ? 'Not established' : 'Not sure' }));

  let scorePct: number | null = null;
  let band: ReadinessResult['band'] = null;
  let capReason: string | null = null;
  if (classified) {
    scorePct = Math.round(scored.reduce((sum, d) => sum + d.raw!, 0) / scored.length);
    const earned = BAND_FLOORS.filter((floor) => scorePct! >= floor).length - 1;
    // A critical question left blank is unknown too, so skipping it cannot lift the band.
    const skipped = questions.filter((q) => q.critical && answers[q.id] === undefined).length;
    const zeros = risky.filter((q) => answers[q.id] === 0).length;
    const gaps = risky.length + skipped;
    const cap = zeros >= 2 ? 0 : gaps >= 1 ? 1 : READINESS_BANDS.length - 1;
    band = READINESS_BANDS[Math.min(earned, cap)];
    if (cap < earned) {
      capReason =
        zeros >= 2
          ? `${zeros} critical questions are not established.`
          : `${gaps} critical ${gaps === 1 ? 'question is' : 'questions are'} not established, not sure or unanswered.`;
    }
  }

  const rounded = scored.map((d) => ({ id: d.id, name: d.name, scorePct: d.raw === null ? null : Math.round(d.raw) }));
  const weakest = rounded
    .filter((d): d is { id: string; name: string; scorePct: number } => d.scorePct !== null && d.scorePct < 100)
    .sort((a, b) => a.scorePct - b.scorePct)
    .slice(0, 3);
  const nextActions = [
    ...risky.map((q) => ({ id: q.id, text: q.critical!.action, link: q.dimension.actionLink, label: q.dimension.actionLabel })),
    ...weakest
      .filter((w) => !risky.some((q) => q.dimension.id === w.id))
      .map((w) => {
        const d = dimensions.find((x) => x.id === w.id)!;
        return { id: d.id, text: d.nextAction, link: d.actionLink, label: d.actionLabel };
      }),
  ].slice(0, 3);

  return { total: questions.length, answered, unsure, dimensions: rounded, classified, scorePct, band, capReason, criticalRisks, weakest, nextActions };
}
