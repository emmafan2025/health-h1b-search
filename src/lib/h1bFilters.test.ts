import { describe, it, expect } from "vitest";
import { applyH1BFilters, countActiveFilters, EMPTY_REFINE_FILTERS } from "./h1bFilters";

// Records the conditions a query receives instead of calling the backend.
const recorder = () => {
  const calls: unknown[][] = [];
  const builder: Record<string, (...args: unknown[]) => unknown> = {};
  for (const method of ["or", "in", "gte", "lte"]) {
    builder[method] = (...args: unknown[]) => {
      calls.push([method, ...args]);
      return builder;
    };
  }
  return { builder, calls };
};

describe("applyH1BFilters", () => {
  it("matches several quarters, years, states and employer types with an 'in' condition", () => {
    const { builder, calls } = recorder();
    applyH1BFilters(builder, {
      quarters: ["Q1", "Q3"],
      years: [2025, 2026],
      states: ["CA", "TX"],
      employerTypes: ["Clinic", "Non-Profit"],
    });
    expect(calls).toContainEqual(["in", "Quarter", ["Q1", "Q3"]]);
    expect(calls).toContainEqual(["in", "Year", [2025, 2026]]);
    expect(calls).toContainEqual(["in", "WORKSITE_STATE", ["CA", "TX"]]);
    expect(calls).toContainEqual(["in", "employer_type", ["Clinic", "Non-Profit"]]);
  });

  it("combines the typed keyword with the chosen filters", () => {
    const { builder, calls } = recorder();
    applyH1BFilters(builder, { searchQuery: "nurse", quarters: ["Q2"], minSalary: 60000, maxSalary: 150000 });
    expect(calls.map((call) => call[0])).toEqual(["or", "gte", "lte", "in"]);
    expect(calls[0][1]).toContain('JOB_TITLE.ilike."%nurse%"');
    expect(calls[0][1]).toContain('EMPLOYER_NAME.ilike."%nurse%"');
    expect(calls[0][1]).toContain('WORKSITE_CITY.ilike."%nurse%"');
  });

  it("narrows the keyword to one field when a 'search in' choice is made", () => {
    const { builder, calls } = recorder();
    applyH1BFilters(builder, { searchQuery: "Mayo", searchScope: "employer" });
    expect(calls).toEqual([["or", 'EMPLOYER_NAME.ilike."%Mayo%"']]);
  });

  it("adds no condition for empty selections", () => {
    const { builder, calls } = recorder();
    applyH1BFilters(builder, { ...EMPTY_REFINE_FILTERS, searchQuery: "  " });
    expect(calls).toEqual([]);
  });
});

describe("countActiveFilters", () => {
  it("counts every selected value and each salary bound", () => {
    expect(countActiveFilters(EMPTY_REFINE_FILTERS)).toBe(0);
    expect(
      countActiveFilters({ ...EMPTY_REFINE_FILTERS, quarters: ["Q1", "Q2"], states: ["CA", "NY"], minSalary: 60000 }),
    ).toBe(5);
  });
});
