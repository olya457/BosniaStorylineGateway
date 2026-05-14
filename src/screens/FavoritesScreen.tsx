import React, {useMemo} from 'react';
import {
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {AppBackground} from '../components/AppBackground';
import {Button, CircleButton} from '../components/Buttons';
import {HeaderBlock} from '../components/HeaderBlock';
import {articles, locations, stories} from '../data/content';
import {colors, fonts, platformInsets, shadow} from '../theme/tokens';
import type {
  ArticleItem,
  FavoriteRecord,
  LocationItem,
  StoryItem,
} from '../types/content';

type FavoritesScreenProps = {
  favorites: FavoriteRecord[];
  onExplore: () => void;
  onOpenLocation: (location: LocationItem) => void;
  onOpenArticle: (article: ArticleItem) => void;
  onOpenStory: (story: StoryItem) => void;
  onRemove: (favorite: FavoriteRecord) => void;
};

type SavedEntry =
  | {kind: 'location'; item: LocationItem}
  | {kind: 'article'; item: ArticleItem}
  | {kind: 'story'; item: StoryItem};

function SavedItem({
  entry,
  onOpen,
  onRemove,
  compact,
  small,
}: {
  entry: SavedEntry;
  onOpen: () => void;
  onRemove: () => void;
  compact: boolean;
  small: boolean;
}) {
  const item = entry.item;
  let subtitle = '';
  let meta = '';

  if (entry.kind === 'location') {
    subtitle = entry.item.shortDescription;
    meta = entry.item.tag;
  } else if (entry.kind === 'article') {
    subtitle = entry.item.shortDescription;
    meta = entry.item.category;
  } else {
    subtitle = entry.item.subtitle;
    meta = 'Visual story';
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onOpen}
      style={({pressed}) => [
        styles.savedItem,
        compact && styles.savedItemCompact,
        pressed && styles.pressed,
      ]}>
      <ImageBackground
        source={item.image}
        resizeMode="cover"
        imageStyle={styles.savedImage}
        style={[
          styles.savedImageWrap,
          compact && styles.savedImageWrapCompact,
          small && styles.savedImageWrapSmall,
        ]}>
        <View style={styles.imageShade} />
        <View style={styles.savedActions}>
          <CircleButton
            icon="💛"
            active
            onPress={onRemove}
            style={styles.mini}
          />
          <CircleButton icon="➡️" onPress={onOpen} style={styles.mini} />
        </View>
      </ImageBackground>
      <View
        style={[
          styles.savedBody,
          compact && styles.savedBodyCompact,
          small && styles.savedBodySmall,
        ]}>
        <Text numberOfLines={1} style={styles.savedMeta}>
          {meta}
        </Text>
        <Text
          numberOfLines={2}
          adjustsFontSizeToFit
          minimumFontScale={0.82}
          style={[styles.savedTitle, small && styles.savedTitleSmall]}>
          {item.title}
        </Text>
        <Text
          numberOfLines={small ? 2 : 3}
          style={[styles.savedText, small && styles.savedTextSmall]}>
          {subtitle}
        </Text>
      </View>
    </Pressable>
  );
}

export function FavoritesScreen({
  favorites,
  onExplore,
  onOpenLocation,
  onOpenArticle,
  onOpenStory,
  onRemove,
}: FavoritesScreenProps) {
  const {height, width} = useWindowDimensions();
  const compact = height < 720 || width < 360;
  const small = height < 670 || width < 350;

  const grouped = useMemo(() => {
    const savedLocations = favorites
      .filter(favorite => favorite.kind === 'location')
      .map(favorite => locations.find(location => location.id === favorite.id))
      .filter((location): location is LocationItem => Boolean(location));
    const savedArticles = favorites
      .filter(favorite => favorite.kind === 'article')
      .map(favorite => articles.find(article => article.id === favorite.id))
      .filter((article): article is ArticleItem => Boolean(article));
    const savedStories = favorites
      .filter(favorite => favorite.kind === 'story')
      .map(favorite => stories.find(story => story.id === favorite.id))
      .filter((story): story is StoryItem => Boolean(story));
    return {savedLocations, savedArticles, savedStories};
  }, [favorites]);

  const count =
    grouped.savedLocations.length +
    grouped.savedArticles.length +
    grouped.savedStories.length;

  const sections = [
    {
      key: 'location' as const,
      title: `📍 Locations (${grouped.savedLocations.length})`,
      items: grouped.savedLocations,
    },
    {
      key: 'article' as const,
      title: `📖 Articles (${grouped.savedArticles.length})`,
      items: grouped.savedArticles,
    },
    {
      key: 'story' as const,
      title: `🖼️ Stories (${grouped.savedStories.length})`,
      items: grouped.savedStories,
    },
  ];

  return (
    <AppBackground>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          compact && styles.contentCompact,
          count === 0 && styles.emptyContent,
        ]}>
        <HeaderBlock
          eyebrow="Your Collection"
          title="Favorites"
          subtitle={`${count} saved ${count === 1 ? 'item' : 'items'}`}
          compact={compact}
        />
        {count === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Text style={styles.emptyIconText}>💙</Text>
            </View>
            <Text style={styles.emptyTitle}>No saved content yet</Text>
            <Text style={styles.emptyText}>
              Explore locations, articles, and stories, then save favorites to
              find them here.
            </Text>
            <Button
              label="Explore"
              tone="gold"
              onPress={onExplore}
              style={styles.emptyButton}
            />
          </View>
        ) : (
          sections.map(section =>
            section.items.length ? (
              <View key={section.key} style={styles.section}>
                <Text style={styles.sectionTitle}>{section.title}</Text>
                {section.items.map(item => {
                  const entry = {kind: section.key, item} as SavedEntry;
                  return (
                    <SavedItem
                      key={item.id}
                      entry={entry}
                      compact={compact}
                      small={small}
                      onOpen={() => {
                        if (section.key === 'location') {
                          onOpenLocation(item as LocationItem);
                        } else if (section.key === 'article') {
                          onOpenArticle(item as ArticleItem);
                        } else {
                          onOpenStory(item as StoryItem);
                        }
                      }}
                      onRemove={() =>
                        onRemove({kind: section.key, id: item.id})
                      }
                    />
                  );
                })}
              </View>
            ) : null,
          )
        )}
      </ScrollView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 26,
    paddingBottom: 122 + platformInsets.navBottom,
  },
  contentCompact: {
    paddingHorizontal: 18,
  },
  emptyContent: {
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    minHeight: 440,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 70,
  },
  emptyIcon: {
    width: 78,
    height: 78,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  emptyIconText: {
    fontSize: 36,
  },
  emptyTitle: {
    color: colors.white,
    fontFamily: fonts.display,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
  emptyText: {
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 18,
    maxWidth: 285,
  },
  emptyButton: {
    alignSelf: 'stretch',
    marginTop: 34,
  },
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    color: colors.gold,
    fontFamily: fonts.body,
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  savedItem: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: 'rgba(47, 140, 255, 0.28)',
    marginBottom: 12,
    ...shadow,
  },
  savedItemCompact: {
    borderRadius: 14,
  },
  savedImage: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  savedImageWrap: {
    height: 154,
    justifyContent: 'flex-start',
  },
  savedImageWrapCompact: {
    height: 124,
  },
  savedImageWrapSmall: {
    height: 104,
  },
  imageShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  savedBody: {
    minHeight: 126,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 16,
  },
  savedBodyCompact: {
    minHeight: 112,
  },
  savedBodySmall: {
    minHeight: 98,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 14,
  },
  savedMeta: {
    color: colors.gold,
    fontFamily: fonts.body,
    fontSize: 12,
    marginBottom: 4,
  },
  savedTitle: {
    color: colors.white,
    fontFamily: fonts.display,
    fontSize: 21,
    lineHeight: 26,
    fontWeight: '700',
  },
  savedTitleSmall: {
    fontSize: 18,
    lineHeight: 23,
  },
  savedText: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
  },
  savedTextSmall: {
    fontSize: 12,
    lineHeight: 17,
  },
  savedActions: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    gap: 8,
  },
  mini: {
    width: 34,
    height: 34,
    borderRadius: 12,
  },
  pressed: {
    opacity: 0.88,
    transform: [{scale: 0.99}],
  },
});
