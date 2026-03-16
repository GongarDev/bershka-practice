/**
 * @author Jesús González
 * @date 16-03-2026
 * @description Este módulo contiene la función `getCategoryPath` que, dado un árbol de categorías y un nombre de categoría,
 * devuelve la ruta completa desde la raíz hasta esa categoría. La función utiliza una búsqueda en profundidad (DFS)
 * para encontrar la categoría objetivo y construir la ruta correspondiente.
 */

export interface Category {
  name: string;
  subcategories: Category[];
}

/**
 * Busca una categoría por su nombre en un árbol de categorías y devuelve la ruta completa a esa categoría.
 * @param categories - Un array de categorías, donde cada categoría puede tener subcategorías anidadas.
 * @param categoryName - El nombre de la categoría a buscar.
 * @returns La ruta completa a la categoría encontrada, o `undefined` si no se encuentra.
 */
export const getCategoryPath = (
  categories: Category[],
  categoryName: string,
): string | undefined => {
  const dfs = (
    nodes: Category[],
    target: string,
    path: string[] = [],
  ): string[] | undefined => {
    for (const node of nodes) {
      const newPath = [...path, node.name];

      if (node.name === target) {
        return newPath;
      }

      const result = dfs(node.subcategories, target, newPath);

      if (result) {
        return result;
      }
    }

    return undefined;
  };

  const result = dfs(categories, categoryName);

  return result ? "/" + result.join("/") : undefined;
};
