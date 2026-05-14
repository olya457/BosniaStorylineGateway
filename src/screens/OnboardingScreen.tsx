import React, {useMemo, useState} from 'react';
import {
  ImageBackground,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {assets} from '../assets';
import {Button} from '../components/Buttons';
import {colors, fonts, platformInsets} from '../theme/tokens';

type OnboardingScreenProps = {
  onFinish: () => void;
};

const pages = [
  {
    image: assets.onboardingWelcome,
    title: 'Welcome to Bosnia Gateway',
    text: 'Discover historical places filled with culture, legends, and forgotten stories.',
  },
  {
    image: assets.onboardingLocations,
    title: 'Explore Historic Locations',
    text: 'Visit fortresses, old towns, bridges, monasteries, and hidden landmarks.',
  },
  {
    image: assets.onboardingStories,
    title: 'Read Historical Stories',
    text: 'Learn about empires, traditions, wars, and cultural heritage across Bosnia.',
  },
  {
    image: assets.onboardingWallpapers,
    title: 'Open Visual Stories',
    text: 'Explore cinematic historical images with short story notes available immediately.',
  },
];

export function OnboardingScreen({onFinish}: OnboardingScreenProps) {
  const [index, setIndex] = useState(0);
  const {height, width} = useWindowDimensions();
  const compact = height < 720 || width < 360;
  const page = pages[index];
  const isLast = index === pages.length - 1;

  const dots = useMemo(
    () =>
      pages.map((_, dotIndex) => (
        <View
          key={dotIndex}
          style={[styles.dot, dotIndex === index && styles.dotActive]}
        />
      )),
    [index],
  );

  const next = () => {
    if (isLast) {
      onFinish();
      return;
    }
    setIndex(value => value + 1);
  };

  return (
    <ImageBackground source={page.image} resizeMode="cover" style={styles.root}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />
      <Pressable style={styles.skip} onPress={onFinish}>
        <Text style={styles.skipText}>Skip</Text>
      </Pressable>
      <View
        style={[
          styles.content,
          compact && styles.contentCompact,
          {paddingBottom: platformInsets.navBottom + 18},
        ]}>
        <View style={styles.dots}>{dots}</View>
        <Text
          style={[styles.title, compact && styles.titleCompact]}
          adjustsFontSizeToFit
          minimumFontScale={0.75}>
          {page.title}
        </Text>
        <Text style={[styles.text, compact && styles.textCompact]}>
          {page.text}
        </Text>
        <Button
          label={isLast ? 'Get Started' : 'Next  ➡️'}
          onPress={next}
          style={styles.button}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.black,
  },
  skip: {
    position: 'absolute',
    right: 24,
    top: 62 + platformInsets.screenTop,
    zIndex: 2,
    padding: 12,
  },
  skipText: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 32,
  },
  contentCompact: {
    paddingHorizontal: 24,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 26,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(47, 140, 255, 0.38)',
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.active,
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
  text: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 16,
  },
  textCompact: {
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
  },
  button: {
    marginTop: 36,
  },
});
