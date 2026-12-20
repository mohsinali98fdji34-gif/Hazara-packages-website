import Category from "./models/Category.js";
import Product from "./models/Product.js";
import { SAMPLE_CATEGORIES, SAMPLE_PRODUCTS } from "../src/data/shelfCatalog.js";

export { SAMPLE_CATEGORIES, SAMPLE_PRODUCTS };

export async function ensureSampleSeed() {
  const catCount = await Category.countDocuments();
  if (catCount === 0) {
    await Category.insertMany(SAMPLE_CATEGORIES);
  }
  const prodCount = await Product.countDocuments();
  if (prodCount === 0) {
    await Product.insertMany(SAMPLE_PRODUCTS);
  }
}
