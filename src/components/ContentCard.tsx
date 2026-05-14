import React from 'react';
import {
  ImageBackground,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {colors, fonts, shadow} from '../theme/tokens';
import {CircleButton} from './Buttons';

type ContentCardProps = {
  title: string;
  tag: string;
  description: string;
  image: ImageSourcePropType;
  meta?: string;
  favorite?: boolean;
  onPress: () => void;
  onFavorite: () => void;
  onShare: () => void;
  compact?: boolean;
};

export function ContentCard({
  title,
  tag,
  description,
  image,
  meta,
  favorite,
  onPress,
  onFavorite,
  onShare,
  compact,
}: ContentCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({pressed}) => [
        styles.card,
        compact && styles.cardCompact,
        pressed && styles.pressed,
      ]}>
      <ImageBackground
        source={image}
        resizeMode="cover"
        imageStyle={styles.image}
        style={[styles.imageWrap, compact && styles.imageWrapCompact]}>
        <View style={styles.imageShade} />
        <View style={styles.cardActions}>
          <CircleButton
            icon="🔗"
            onPress={onShare}
            style={styles.smallCircle}
          />
          <CircleButton
            icon={favorite ? '💛' : '🤍'}
            active={favorite}
            onPress={onFavorite}
            style={styles.smallCircle}
          />
        </View>
        <View style={styles.tagPill}>
          <Text numberOfLines={1} style={styles.tagText}>
            {tag}
          </Text>
        </View>
      </ImageBackground>
      <View style={styles.body}>
        {meta ? <Text style={styles.meta}>{meta}</Text> : null}
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
        <Text numberOfLines={compact ? 2 : 3} style={styles.description}>
          {description}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 16,
    ...shadow,
  },
  cardCompact: {
    marginBottom: 12,
  },
  imageWrap: {
    height: 164,
    justifyContent: 'space-between',
  },
  imageWrapCompact: {
    height: 126,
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
    alignSelf: 'flex-end',
    flexDirection: 'row',
    gap: 8,
    padding: 12,
  },
  smallCircle: {
    width: 34,
    height: 34,
    borderRadius: 13,
  },
  tagPill: {
    alignSelf: 'flex-start',
    marginLeft: 12,
    marginBottom: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(104, 73, 153, 0.86)',
  },
  tagText: {
    color: colors.text,
    fontSize: 10,
    fontFamily: fonts.body,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  body: {
    padding: 14,
    backgroundColor: colors.panel,
  },
  meta: {
    color: colors.gold,
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 5,
  },
  title: {
    color: colors.white,
    fontFamily: fonts.display,
    fontSize: 20,
    lineHeight: 25,
    fontWeight: '700',
  },
  description: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
  },
  pressed: {
    transform: [{scale: 0.99}],
    opacity: 0.92,
  },
});
