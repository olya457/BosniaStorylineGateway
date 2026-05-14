import React from 'react';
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
import {stories} from '../data/content';
import {colors, fonts, platformInsets, shadow} from '../theme/tokens';
import type {StoryItem} from '../types/content';

type StoriesScreenProps = {
  isFavorite: (id: string) => boolean;
  onFavorite: (story: StoryItem) => void;
  onShare: (story: StoryItem) => void;
  onOpen: (story: StoryItem) => void;
};

export function StoriesScreen({
  isFavorite,
  onFavorite,
  onShare,
  onOpen,
}: StoriesScreenProps) {
  const {height, width} = useWindowDimensions();
  const compact = height < 720 || width < 360;

  return (
    <AppBackground>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          compact && styles.contentCompact,
        ]}>
        <HeaderBlock
          eyebrow="Cinematic Collection"
          title="Historical Image Stories"
          subtitle={`${stories.length} of ${stories.length} available`}
          compact={compact}
        />
        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>
        <Text style={styles.helper}>
          Open any image to read the story connected to its scene.
        </Text>
        <View style={styles.grid}>
          {stories.map(story => (
            <Pressable
              key={story.id}
              accessibilityRole="button"
              onPress={() => onOpen(story)}
              style={({pressed}) => [
                styles.card,
                compact && styles.cardCompact,
                pressed && styles.pressed,
              ]}>
              <ImageBackground
                source={story.image}
                resizeMode="cover"
                imageStyle={styles.image}
                style={styles.imageWrap}>
                <View style={styles.imageShade} />
                <View style={styles.cardActions}>
                  <CircleButton
                    icon="🔗"
                    onPress={() => onShare(story)}
                    style={styles.mini}
                  />
                  <CircleButton
                    icon={isFavorite(story.id) ? '💛' : '🤍'}
                    active={isFavorite(story.id)}
                    onPress={() => onFavorite(story)}
                    style={styles.mini}
                  />
                </View>
                <View style={styles.cardText}>
                  <Text numberOfLines={2} style={styles.cardTitle}>
                    {story.title}
                  </Text>
                  <Text numberOfLines={2} style={styles.cardSubtitle}>
                    {story.subtitle}
                  </Text>
                </View>
              </ImageBackground>
              <Button
                label="Open"
                icon="📖"
                onPress={() => onOpen(story)}
                style={styles.openButton}
              />
            </Pressable>
          ))}
        </View>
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
    width: '100%',
    backgroundColor: colors.gold,
  },
  helper: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 18,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  card: {
    width: '47.8%',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    ...shadow,
  },
  cardCompact: {
    width: '100%',
  },
  imageWrap: {
    height: 208,
    justifyContent: 'space-between',
  },
  image: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  imageShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.24)',
  },
  cardActions: {
    flexDirection: 'row',
    alignSelf: 'flex-end',
    gap: 6,
    padding: 8,
  },
  mini: {
    width: 32,
    height: 32,
    borderRadius: 12,
  },
  cardText: {
    padding: 12,
  },
  cardTitle: {
    color: colors.white,
    fontFamily: fonts.display,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '700',
  },
  cardSubtitle: {
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
  },
  openButton: {
    minHeight: 44,
    borderRadius: 12,
    margin: 10,
    marginTop: 0,
  },
  pressed: {
    opacity: 0.88,
    transform: [{scale: 0.99}],
  },
});
