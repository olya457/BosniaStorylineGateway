import React from 'react';
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {AppBackground} from '../components/AppBackground';
import {CircleButton} from '../components/Buttons';
import {colors, fonts, platformInsets} from '../theme/tokens';
import type {StoryItem} from '../types/content';

type StoryDetailScreenProps = {
  story: StoryItem;
  favorite: boolean;
  onBack: () => void;
  onFavorite: () => void;
  onShare: () => void;
};

export function StoryDetailScreen({
  story,
  favorite,
  onBack,
  onFavorite,
  onShare,
}: StoryDetailScreenProps) {
  const {height, width} = useWindowDimensions();
  const compact = height < 720 || width < 360;

  return (
    <AppBackground image={story.image} overlayOpacity={0.76}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        <ImageBackground
          source={story.image}
          resizeMode="cover"
          imageStyle={styles.heroImage}
          style={[styles.hero, compact && styles.heroCompact]}>
          <View style={styles.heroShade} />
          <View style={styles.topActions}>
            <CircleButton icon="⬅️" onPress={onBack} />
            <View style={styles.rightActions}>
              <CircleButton icon="🔗" onPress={onShare} />
              <CircleButton
                icon={favorite ? '💛' : '🤍'}
                active={favorite}
                onPress={onFavorite}
              />
            </View>
          </View>
          <View style={styles.label}>
            <Text style={styles.labelText}>Visual Story</Text>
          </View>
        </ImageBackground>
        <View style={styles.body}>
          <Text style={styles.subtitle}>{story.subtitle}</Text>
          <Text
            style={[styles.title, compact && styles.titleCompact]}
            adjustsFontSizeToFit
            minimumFontScale={0.76}>
            {story.title}
          </Text>
          <View style={styles.divider} />
          <Text style={styles.story}>{story.story}</Text>
        </View>
      </ScrollView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 22,
    paddingTop: 56,
    paddingBottom: 126 + platformInsets.navBottom,
  },
  hero: {
    height: 430,
    borderRadius: 22,
    overflow: 'hidden',
    justifyContent: 'space-between',
    backgroundColor: colors.night,
  },
  heroCompact: {
    height: 320,
  },
  heroImage: {
    borderRadius: 22,
  },
  heroShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.16)',
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  rightActions: {
    flexDirection: 'row',
    gap: 10,
  },
  label: {
    alignSelf: 'flex-start',
    margin: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(224, 173, 55, 0.26)',
    borderWidth: 1,
    borderColor: 'rgba(224, 173, 55, 0.45)',
  },
  labelText: {
    color: colors.goldSoft,
    fontFamily: fonts.body,
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  body: {
    paddingTop: 24,
  },
  subtitle: {
    color: colors.gold,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  title: {
    color: colors.white,
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 37,
    fontWeight: '700',
  },
  titleCompact: {
    fontSize: 26,
    lineHeight: 32,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 18,
  },
  story: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 25,
  },
});
