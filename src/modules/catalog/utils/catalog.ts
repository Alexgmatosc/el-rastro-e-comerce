import type { Product } from "../../../types/product";

export function groupProductsByCategory(products: Product[]) {
  return products.reduce(
    (acc, product) => {
      const key = product.category;
      if (!acc[key]) acc[key] = [];
      acc[key].push(product);
      return acc;
    },
    {} as Record<string, Product[]>,
  );
}

export function getCatalogFacets(products: Product[]) {
  return {
    categories: [...new Set(products.map((product) => product.category))].sort(),
    sizes: [...new Set(products.flatMap((product) => product.sizes))].sort(),
    colors: [...new Set(products.flatMap((product) => product.colors))].sort(),
  };
}
