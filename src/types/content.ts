import type {ImageSourcePropType} from 'react-native';

export type TabKey =
  | 'locations'
  | 'articles'
  | 'map'
  | 'favorites'
  | 'questionnaire'
  | 'stories';

export type FavoriteKind = 'location' | 'article' | 'story';

export type FavoriteRecord = {
  id: string;
  kind: FavoriteKind;
};

export type LocationItem = {
  id: string;
  title: string;
  tag: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  shortDescription: string;
  fullDescription: string;
  image: ImageSourcePropType;
  accent: string;
};

export type ArticleStatement = {
  text: string;
  answer: boolean;
};

export type ArticleItem = {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  statements: ArticleStatement[];
  image: ImageSourcePropType;
  relatedLocationId: string;
};

export type QuestionnaireCategory =
  | 'Spiritual Bosnia'
  | 'Royal & Medieval Bosnia'
  | 'Cultural Crossroads'
  | 'Hidden Historical Routes';

export type QuestionnaireOption = {
  text: string;
  category: QuestionnaireCategory;
};

export type QuestionnaireQuestion = {
  id: string;
  title: string;
  options: QuestionnaireOption[];
};

export type StoryItem = {
  id: string;
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
  story: string;
};
