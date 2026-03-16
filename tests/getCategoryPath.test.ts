import { describe, it, expect } from "vitest";
import { getCategoryPath, Category } from "../src/getCategoryPath";

const categories: Category[] = [
  {
    name: "category1",
    subcategories: [
      {
        name: "category2",
        subcategories: [],
      },
      {
        name: "category3",
        subcategories: [
          {
            name: "category4",
            subcategories: [],
          },
        ],
      },
    ],
  },
  {
    name: "category5",
    subcategories: [],
  },
];

describe("getCategoryPath", () => {
  it("finds deep category", () => {
    expect(getCategoryPath(categories, "category4")).toBe(
      "/category1/category3/category4",
    );
  });

  it("finds mid category", () => {
    expect(getCategoryPath(categories, "category2")).toBe(
      "/category1/category2",
    );
  });

  it("finds root category", () => {
    expect(getCategoryPath(categories, "category5")).toBe("/category5");
  });

  it("returns undefined if not found", () => {
    expect(getCategoryPath(categories, "category999")).toBeUndefined();
  });
});
