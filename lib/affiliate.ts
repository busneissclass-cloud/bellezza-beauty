/**
 * Compatibility shim — the product catalogue now lives in lib/products.ts.
 * Edit affiliate links there (each product's `affiliate_link` field).
 * See AFFILIATE_SETUP.md for plain-language instructions.
 */
export {
  PRODUCTS,
  SUBCATEGORIES,
  getProduct,
  productPath,
  productsByCategory,
  productsBySubcategory,
  relatedProducts,
  searchProducts,
  type Product,
  type ProductCategory,
  type ProductFaq,
} from "./products";

import type { Product, ProductCategory } from "./products";

/** Legacy alias kept for existing imports. */
export type AffiliateCategory = ProductCategory;
/** Legacy alias kept for existing imports. */
export type AffiliateProduct = Product;
