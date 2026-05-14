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
import {Button, CircleButton} from '../components/Buttons';
import {colors, fonts, platformInsets} from '../theme/tokens';
import type {LocationItem} from '../types/content';

type LocationDetailScreenProps = {
  location: LocationItem;
  favorite: boolean;
  onBack: () => void;
  onFavorite: () => void;
  onShare: () => void;
  onOpenMap: () => void;
};

export function LocationDetailScreen({
  location,
  favorite,
  onBack,
  onFavorite,
  onShare,
  onOpenMap,
}: LocationDetailScreenProps) {
  const {height, width} = useWindowDimensions();
  const compact = height < 720 || width < 360;

  return (
    <AppBackground image={location.image} overlayOpacity={0.72}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        <ImageBackground
          source={location.image}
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
          <View style={styles.tag}>
            <Text style={styles.tagText}>{location.tag}</Text>
          </View>
        </ImageBackground>
        <View style={styles.body}>
          <Text style={styles.meta}>
            📍 {location.coordinates.latitude.toFixed(4)},{' '}
            {location.coordinates.longitude.toFixed(4)}
          </Text>
          <Text
            style={[styles.title, compact && styles.titleCompact]}
            adjustsFontSizeToFit
            minimumFontScale={0.76}>
            {location.title}
          </Text>
          <View style={styles.divider} />
          <Text style={styles.description}>{location.fullDescription}</Text>
          <Button
            label="Open on Map"
            icon="🗺️"
            onPress={onOpenMap}
            style={styles.button}
          />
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
    height: 294,
    borderRadius: 20,
    overflow: 'hidden',
    justifyContent: 'space-between',
    backgroundColor: colors.night,
  },
  heroCompact: {
    height: 226,
  },
  heroImage: {
    borderRadius: 20,
  },
  heroShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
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
  tag: {
    alignSelf: 'flex-start',
    margin: 16,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 12,
    backgroundColor: 'rgba(104, 73, 153, 0.88)',
  },
  tagText: {
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  body: {
    paddingTop: 22,
  },
  meta: {
    color: colors.gold,
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 8,
  },
  title: {
    color: colors.white,
    fontFamily: fonts.display,
    fontSize: 31,
    lineHeight: 38,
    fontWeight: '700',
  },
  titleCompact: {
    fontSize: 27,
    lineHeight: 33,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 18,
  },
  description: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 25,
  },
  button: {
    marginTop: 24,
  },
});
