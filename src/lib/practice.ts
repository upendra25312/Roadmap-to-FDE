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

export type PracticeRating = 0 | 1 | 2 | 3 | 4 | 'unassessed' | 'na';

export interface MaturityDimension {
  id: string;
  name: string;
  criticalGate?: string;
  levels: [string, string, string, string, string];
  actionLink: string;
  actionLabel: string;
  nextAction: string;
}

export interface PracticeGapItem {
  id: string;
  name: string;
  currentLabel: string;
  isCritical: boolean;
  priority: 1 | 2 | 3;
  nextAction: string;
  actionLink: string;
  actionLabel: string;
}

export interface PracticeReadinessResult {
  assessedCount: number;
  applicableCount: number;
  totalCount: number;
  coveragePct: number;
  normalizedScorePct: number | null;
  maturityBand: 'Not assessed' | 'Initial' | 'Developing' | 'Defined' | 'Managed' | 'Optimising';
  criticalGaps: { id: string; name: string; gate: string; reason: string }[];
  unassessedIds: string[];
  actionPlan: PracticeGapItem[];
}

export interface PracticeReadinessAnswers {
  ratings: Record<string, PracticeRating>;
  naReasons: Record<string, string>;
}

/** Keeps only known ratings and text reasons from a saved value. Null when it is not a saved value at all. */
export function sanitizeReadiness(value: unknown): PracticeReadinessAnswers | null {
  const object = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null);
  const saved = object(value);
  if (!object(saved?.ratings)) return null;
  const keep = <T,>(v: unknown, ok: (x: unknown) => boolean) =>
    Object.fromEntries(Object.entries(object(v) ?? {}).filter(([, x]) => ok(x))) as Record<string, T>;
  return {
    ratings: keep<PracticeRating>(saved!.ratings, (x) => [0, 1, 2, 3, 4, 'unassessed', 'na'].includes(x as PracticeRating)),
    naReasons: keep<string>(saved!.naReasons, (x) => typeof x === 'string'),
  };
}

/** A critical gate cannot be "not applicable", including in answers saved before that rule. */
export function effectiveRating(dim: MaturityDimension, ratings: Record<string, PracticeRating>): PracticeRating {
  const r = ratings[dim.id] ?? 'unassessed';
  return r === 'na' && dim.criticalGate ? 'unassessed' : r;
}

/**
 * Evaluates practice maturity while preventing high aggregate scores from concealing
 * missing critical readiness gates or unassessed dimensions.
 */
export function computePracticeReadiness(
  dimensions: MaturityDimension[],
  ratings: Record<string, PracticeRating>,
  naReasons: Record<string, string>,
): PracticeReadinessResult {
  let assessedCount = 0;
  let applicableCount = 0;
  let scoreSum = 0;
  const criticalGaps: { id: string; name: string; gate: string; reason: string }[] = [];
  const unassessedIds: string[] = [];
  const actionPlan: PracticeGapItem[] = [];

  for (const dim of dimensions) {
    const r = effectiveRating(dim, ratings);
    if (r === 'na') {
      const hasReason = (naReasons[dim.id] ?? '').trim().length >= 5;
      if (!hasReason) {
        unassessedIds.push(dim.id);
        applicableCount += 1;
      }
      continue;
    }
    applicableCount += 1;
    if (r === 'unassessed') {
      unassessedIds.push(dim.id);
      if (dim.criticalGate) {
        criticalGaps.push({
          id: dim.id,
          name: dim.name,
          gate: dim.criticalGate,
          reason: 'Not assessed yet — cannot verify gate.',
        });
      }
      actionPlan.push({
        id: dim.id,
        name: dim.name,
        currentLabel: 'Not assessed',
        isCritical: Boolean(dim.criticalGate),
        priority: dim.criticalGate ? 1 : 3,
        nextAction: `Gather evidence to assess ${dim.name.replace(/^\d+\.\s*/, '')} (target Level 2+).`,
        actionLink: dim.actionLink,
        actionLabel: dim.actionLabel,
      });
      continue;
    }
    assessedCount += 1;
    scoreSum += r;
    if (dim.criticalGate && r < 2) {
      criticalGaps.push({
        id: dim.id,
        name: dim.name,
        gate: dim.criticalGate,
        reason: `Rated Level ${r} (minimum Level 2 Demonstrated required for release gate).`,
      });
    }
    if (r < 3) {
      actionPlan.push({
        id: dim.id,
        name: dim.name,
        currentLabel: `Level ${r}`,
        isCritical: Boolean(dim.criticalGate && r < 2),
        priority: dim.criticalGate && r < 2 ? 1 : r < 2 ? 2 : 3,
        nextAction: dim.nextAction,
        actionLink: dim.actionLink,
        actionLabel: dim.actionLabel,
      });
    }
  }

  actionPlan.sort((a, b) => a.priority - b.priority);

  const coveragePct = applicableCount > 0 ? Math.round((assessedCount / applicableCount) * 100) : 0;
  const normalizedScorePct = assessedCount > 0 ? Math.round((scoreSum / (assessedCount * 4)) * 100) : null;

  let maturityBand: PracticeReadinessResult['maturityBand'] = 'Not assessed';
  if (normalizedScorePct !== null) {
    if (normalizedScorePct < 25) maturityBand = 'Initial';
    else if (normalizedScorePct < 50) maturityBand = 'Developing';
    else if (normalizedScorePct < 75) maturityBand = 'Defined';
    else if (normalizedScorePct < 90) maturityBand = 'Managed';
    else maturityBand = 'Optimising';
  }

  return {
    assessedCount,
    applicableCount,
    totalCount: dimensions.length,
    coveragePct,
    normalizedScorePct,
    maturityBand,
    criticalGaps,
    unassessedIds,
    actionPlan,
  };
}
