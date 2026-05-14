import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {Share, StatusBar, StyleSheet, View} from 'react-native';
import {BottomNav} from './src/components/BottomNav';
import {articles, locations, stories} from './src/data/content';
import {ArticleDetailScreen} from './src/screens/ArticleDetailScreen';
import {ArticlesScreen} from './src/screens/ArticlesScreen';
import {FavoritesScreen} from './src/screens/FavoritesScreen';
import {LoaderScreen} from './src/screens/LoaderScreen';
import {LocationDetailScreen} from './src/screens/LocationDetailScreen';
import {LocationsScreen} from './src/screens/LocationsScreen';
import {MapScreen} from './src/screens/MapScreen';
import {OnboardingScreen} from './src/screens/OnboardingScreen';
import {QuestionnaireScreen} from './src/screens/QuestionnaireScreen';
import {StoriesScreen} from './src/screens/StoriesScreen';
import {StoryDetailScreen} from './src/screens/StoryDetailScreen';
import {
  loadCompletedArticles,
  loadFavorites,
  loadOnboardingComplete,
  saveCompletedArticles,
  saveFavorites,
  saveOnboardingComplete,
} from './src/storage/appStorage';
import {colors} from './src/theme/tokens';
import type {
  ArticleItem,
  FavoriteKind,
  FavoriteRecord,
  LocationItem,
  StoryItem,
  TabKey,
} from './src/types/content';

type Phase = 'loading' | 'onboarding' | 'main';

type DetailState =
  | {kind: 'location'; id: string}
  | {kind: 'article'; id: string}
  | {kind: 'story'; id: string}
  | undefined;

function App(): React.JSX.Element {
  const [phase, setPhase] = useState<Phase>('loading');
  const [loaderComplete, setLoaderComplete] = useState(false);
  const [storageReady, setStorageReady] = useState(false);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('locations');
  const [detail, setDetail] = useState<DetailState>();
  const [mapFocusId, setMapFocusId] = useState<string | undefined>();
  const [favorites, setFavorites] = useState<FavoriteRecord[]>([]);
  const [completedArticles, setCompletedArticles] = useState<string[]>([]);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      loadFavorites(),
      loadCompletedArticles(),
      loadOnboardingComplete(),
    ]).then(([storedFavorites, storedArticles, storedOnboarding]) => {
      if (!mounted) {
        return;
      }
      setFavorites(storedFavorites);
      setCompletedArticles(storedArticles);
      setOnboardingComplete(storedOnboarding);
      setStorageReady(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (phase === 'loading' && loaderComplete && storageReady) {
      setPhase(onboardingComplete ? 'main' : 'onboarding');
    }
  }, [loaderComplete, onboardingComplete, phase, storageReady]);

  const isFavorite = useCallback(
    (kind: FavoriteKind, id: string) =>
      favorites.some(favorite => favorite.kind === kind && favorite.id === id),
    [favorites],
  );

  const toggleFavorite = useCallback((kind: FavoriteKind, id: string) => {
    setFavorites(current => {
      const exists = current.some(
        favorite => favorite.kind === kind && favorite.id === id,
      );
      const next = exists
        ? current.filter(
            favorite => !(favorite.kind === kind && favorite.id === id),
          )
        : [...current, {kind, id}];
      saveFavorites(next);
      return next;
    });
  }, []);

  const completeArticle = useCallback((articleId: string) => {
    setCompletedArticles(current => {
      if (current.includes(articleId)) {
        return current;
      }
      const next = [...current, articleId];
      saveCompletedArticles(next);
      return next;
    });
  }, []);

  const shareMessage = useCallback((message: string) => {
    Share.share({message});
  }, []);

  const shareLocation = useCallback(
    (location: LocationItem) =>
      shareMessage(
        `${location.title}\n${location.tag}\n${
          location.shortDescription
        }\n${location.coordinates.latitude.toFixed(
          4,
        )}, ${location.coordinates.longitude.toFixed(4)}`,
      ),
    [shareMessage],
  );

  const shareArticle = useCallback(
    (article: ArticleItem) =>
      shareMessage(
        `${article.title}\n${article.category}\n${article.shortDescription}`,
      ),
    [shareMessage],
  );

  const shareStory = useCallback(
    (story: StoryItem) =>
      shareMessage(`${story.title}\n${story.subtitle}\n${story.story}`),
    [shareMessage],
  );

  const finishOnboarding = useCallback(() => {
    setOnboardingComplete(true);
    saveOnboardingComplete(true);
    setPhase('main');
  }, []);

  const openLocation = useCallback((location: LocationItem) => {
    setDetail({kind: 'location', id: location.id});
  }, []);

  const openArticle = useCallback((article: ArticleItem) => {
    setDetail({kind: 'article', id: article.id});
  }, []);

  const openStory = useCallback((story: StoryItem) => {
    setDetail({kind: 'story', id: story.id});
  }, []);

  const openTab = useCallback((tab: TabKey) => {
    setDetail(undefined);
    setActiveTab(tab);
  }, []);

  const favoriteApi = useMemo(
    () => ({
      location: {
        is: (id: string) => isFavorite('location', id),
        toggle: (location: LocationItem) =>
          toggleFavorite('location', location.id),
      },
      article: {
        is: (id: string) => isFavorite('article', id),
        toggle: (article: ArticleItem) => toggleFavorite('article', article.id),
      },
      story: {
        is: (id: string) => isFavorite('story', id),
        toggle: (story: StoryItem) => toggleFavorite('story', story.id),
      },
    }),
    [isFavorite, toggleFavorite],
  );

  const openMapFromLocation = useCallback((location: LocationItem) => {
    setMapFocusId(location.id);
    setDetail(undefined);
    setActiveTab('map');
  }, []);

  const renderDetail = () => {
    if (!detail) {
      return undefined;
    }
    if (detail.kind === 'location') {
      const location = locations.find(item => item.id === detail.id);
      if (!location) {
        return undefined;
      }
      return (
        <LocationDetailScreen
          location={location}
          favorite={favoriteApi.location.is(location.id)}
          onBack={() => setDetail(undefined)}
          onFavorite={() => favoriteApi.location.toggle(location)}
          onShare={() => shareLocation(location)}
          onOpenMap={() => openMapFromLocation(location)}
        />
      );
    }
    if (detail.kind === 'article') {
      const article = articles.find(item => item.id === detail.id);
      if (!article) {
        return undefined;
      }
      return (
        <ArticleDetailScreen
          article={article}
          favorite={favoriteApi.article.is(article.id)}
          completed={completedArticles.includes(article.id)}
          onBack={() => setDetail(undefined)}
          onFavorite={() => favoriteApi.article.toggle(article)}
          onShare={() => shareArticle(article)}
          onComplete={() => completeArticle(article.id)}
        />
      );
    }
    const story = stories.find(item => item.id === detail.id);
    if (!story) {
      return undefined;
    }
    return (
      <StoryDetailScreen
        story={story}
        favorite={favoriteApi.story.is(story.id)}
        onBack={() => setDetail(undefined)}
        onFavorite={() => favoriteApi.story.toggle(story)}
        onShare={() => shareStory(story)}
      />
    );
  };

  const renderTab = () => {
    switch (activeTab) {
      case 'articles':
        return (
          <ArticlesScreen
            completedArticleIds={completedArticles}
            isFavorite={favoriteApi.article.is}
            onFavorite={favoriteApi.article.toggle}
            onShare={shareArticle}
            onOpen={openArticle}
          />
        );
      case 'map':
        return (
          <MapScreen
            selectedLocationId={mapFocusId}
            onOpenLocation={openLocation}
          />
        );
      case 'favorites':
        return (
          <FavoritesScreen
            favorites={favorites}
            onExplore={() => openTab('locations')}
            onOpenLocation={openLocation}
            onOpenArticle={openArticle}
            onOpenStory={openStory}
            onRemove={favorite => toggleFavorite(favorite.kind, favorite.id)}
          />
        );
      case 'questionnaire':
        return (
          <QuestionnaireScreen
            isFavorite={favoriteApi.location.is}
            onFavorite={favoriteApi.location.toggle}
            onShare={shareLocation}
            onOpenLocation={openLocation}
          />
        );
      case 'stories':
        return (
          <StoriesScreen
            isFavorite={favoriteApi.story.is}
            onFavorite={favoriteApi.story.toggle}
            onShare={shareStory}
            onOpen={openStory}
          />
        );
      case 'locations':
      default:
        return (
          <LocationsScreen
            isFavorite={favoriteApi.location.is}
            onFavorite={favoriteApi.location.toggle}
            onShare={shareLocation}
            onOpen={openLocation}
          />
        );
    }
  };

  if (phase === 'loading') {
    return <LoaderScreen onDone={() => setLoaderComplete(true)} />;
  }

  if (phase === 'onboarding') {
    return <OnboardingScreen onFinish={finishOnboarding} />;
  }

  const detailScreen = renderDetail();

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />
      {detailScreen ?? renderTab()}
      <BottomNav activeTab={activeTab} onChange={openTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.black,
  },
});

export default App;
