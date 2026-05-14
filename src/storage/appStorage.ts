import AsyncStorage from '@react-native-async-storage/async-storage';
import type {FavoriteRecord} from '../types/content';

const favoriteKey = 'bosnia-gateway:favorites';
const completedArticleKey = 'bosnia-gateway:completed-articles';
const onboardingKey = 'bosnia-gateway:onboarding-complete';

const readJson = async <T>(key: string, fallback: T): Promise<T> => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const writeJson = async <T>(key: string, value: T): Promise<void> => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

export const loadFavorites = () => readJson<FavoriteRecord[]>(favoriteKey, []);

export const saveFavorites = (favorites: FavoriteRecord[]) =>
  writeJson(favoriteKey, favorites);

export const loadCompletedArticles = () =>
  readJson<string[]>(completedArticleKey, []);

export const saveCompletedArticles = (articleIds: string[]) =>
  writeJson(completedArticleKey, articleIds);

export const loadOnboardingComplete = () =>
  readJson<boolean>(onboardingKey, false);

export const saveOnboardingComplete = (complete: boolean) =>
  writeJson(onboardingKey, complete);
