import { siteConfig } from "@/data/site";

export const AC_UNIT_TYPES = [
  { id: "split", label: "Wall Split AC", deltaPerUnit: 0 },
  { id: "window", label: "Window AC", deltaPerUnit: -10 },
  { id: "cassette", label: "Ceiling Cassette / Ducted", deltaPerUnit: 30 },
] as const;

export type AcUnitTypeId = (typeof AC_UNIT_TYPES)[number]["id"];

export interface QuoteInput {
  packageId: string;
  unitType: AcUnitTypeId;
  units: number;
}

export interface QuoteEstimate {
  packageId: string;
  packageName: string;
  unitType: AcUnitTypeId;
  unitTypeLabel: string;
  units: number;
  subtotal: number;
  discount: number;
  total: number;
  estimatedMinutes: number;
}

export function isValidPackageId(id: string): boolean {
  return siteConfig.packagesSection.packages.some((pkg) => pkg.id === id);
}

export function isValidUnitType(id: string): id is AcUnitTypeId {
  return AC_UNIT_TYPES.some((unit) => unit.id === id);
}

export function calculateQuote(input: QuoteInput): QuoteEstimate {
  const safeUnits = Math.max(1, Math.min(12, Math.floor(input.units || 1)));
  const pkg =
    siteConfig.packagesSection.packages.find((p) => p.id === input.packageId) ??
    siteConfig.packagesSection.packages[0];
  const unitMeta =
    AC_UNIT_TYPES.find((u) => u.id === input.unitType) ?? AC_UNIT_TYPES[0];

  let subtotal = 0;
  let discount = 0;

  if (pkg.id === "home-bundle") {
    const includedUnits = 3;
    const extraUnits = Math.max(0, safeUnits - includedUnits);
    const extraUnitRate = 85 + unitMeta.deltaPerUnit;
    const adjustmentForBase = Math.max(
      -30,
      unitMeta.deltaPerUnit * Math.min(safeUnits, includedUnits)
    );
    subtotal = pkg.price + adjustmentForBase + extraUnits * extraUnitRate;
  } else {
    const perUnit = Math.max(49, pkg.price + unitMeta.deltaPerUnit);
    subtotal = perUnit * safeUnits;
    if (safeUnits >= 2) {
      discount = Math.round(subtotal * 0.1);
    }
  }

  const total = Math.max(49, subtotal - discount);
  const minutesPerUnit = pkg.id === "essential" ? 45 : 60;
  const estimatedMinutes = safeUnits * minutesPerUnit;

  return {
    packageId: pkg.id,
    packageName: pkg.name,
    unitType: unitMeta.id,
    unitTypeLabel: unitMeta.label,
    units: safeUnits,
    subtotal,
    discount,
    total,
    estimatedMinutes,
  };
}
