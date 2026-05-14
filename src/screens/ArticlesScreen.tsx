import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {AppBackground} from '../components/AppBackground';
import {ContentCard} from '../components/ContentCard';
import {HeaderBlock} from '../components/HeaderBlock';
import {articles} from '../data/content';
import {colors, fonts, platformInsets} from '../theme/tokens';
import type {ArticleItem} from '../types/content';

type ArticlesScreenProps = {
  completedArticleIds: string[];
  isFavorite: (id: string) => boolean;
  onFavorite: (article: ArticleItem) => void;
  onShare: (article: ArticleItem) => void;
  onOpen: (article: ArticleItem) => void;
};

export function ArticlesScreen({
  completedArticleIds,
  isFavorite,
  onFavorite,
  onShare,
  onOpen,
}: ArticlesScreenProps) {
  const {height, width} = useWindowDimensions();
  const compact = height < 720 || width < 360;
  const completedCount = completedArticleIds.length;
  const remaining = Math.max(articles.length - completedCount, 0);

  return (
    <AppBackground>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          compact && styles.contentCompact,
        ]}>
        <HeaderBlock
          eyebrow="Historical Archive"
          title="Articles"
          subtitle={`${completedCount}/${articles.length} completed · ${remaining} more to read`}
          compact={compact}
        />
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {width: `${(completedCount / articles.length) * 100}%`},
            ]}
          />
        </View>
        {articles.map(article => (
          <View key={article.id}>
            <ContentCard
              title={article.title}
              tag={article.category}
              description={article.shortDescription}
              image={article.image}
              compact={compact}
              favorite={isFavorite(article.id)}
              onFavorite={() => onFavorite(article)}
              onShare={() => onShare(article)}
              onPress={() => onOpen(article)}
            />
            {completedArticleIds.includes(article.id) ? (
              <View style={styles.completedBadge}>
                <Text style={styles.completedText}>✓ Completed</Text>
              </View>
            ) : null}
          </View>
        ))}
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
  progressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    marginBottom: 18,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.gold,
  },
  completedBadge: {
    position: 'absolute',
    right: 12,
    bottom: 28,
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 5,
    backgroundColor: 'rgba(63, 158, 109, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(63, 158, 109, 0.46)',
  },
  completedText: {
    color: '#8ad9a9',
    fontFamily: fonts.body,
    fontSize: 11,
    fontWeight: '700',
  },
});
