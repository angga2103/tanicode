import {
  getPublishedProducts,
  getProductFilterOptions,
} from '../services/contentRepository';

export const products = getPublishedProducts();
export const productCategories = getProductFilterOptions().categories;
