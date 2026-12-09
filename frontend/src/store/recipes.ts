export type ComplexityLevel = "easy" | "moderate" | "involved" | "unrated";

export const COMPLEXITY_LABELS: Record<ComplexityLevel, string> = {
  easy: "Easy",
  moderate: "Moderate",
  involved: "Involved",
  unrated: "Unrated",
};

export type Ingredient = { name: string; quantity: number | null; unit: string };

export interface Recipe {
  id: string;
  name: string;
  summary: string;
  region?: string;
  reference?: boolean;
  servings: number | null;
  minutes: number | null;
  ingredients: Ingredient[];
  steps?: string[];
  complexity?: { level: ComplexityLevel; reason: string };
  seasonal_matches?: string[];
  photo: { url: string; credit: string; license: string; illustration: boolean; license_url?: string; source_url?: string };
  attribution: {
    credit: string;
    url: string;
    revision_url: string;
    history_url: string;
    license: string;
    license_url: string;
    changes: string;
    translated: boolean;
  };
}

export function measure(ingredient: Ingredient, scale = 1): string {
  if (ingredient.unit === "to_taste") return "To taste";
  return ingredient.quantity == null ? "" : [
    new Intl.NumberFormat(undefined, { maximumSignificantDigits: 4 }).format(ingredient.quantity * scale),
    ingredient.unit,
  ].filter(Boolean).join(" ");
}
