import { getPublishedPosts, getPostCategories } from '../services/contentRepository';

export const journalTopics = getPostCategories();
export const journalEntries = getPublishedPosts();
