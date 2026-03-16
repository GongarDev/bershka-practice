import { getCategoryPath, Category } from "./getCategoryPath";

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

console.log(getCategoryPath(categories, "category4"));
console.log(getCategoryPath(categories, "category2"));
console.log(getCategoryPath(categories, "category5"));
