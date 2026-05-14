import React from 'react';
import {StyleSheet, Text, View, useWindowDimensions} from 'react-native';
import {colors, fonts} from '../theme/tokens';

type HeaderBlockProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  compact?: boolean;
};

export function HeaderBlock({
  eyebrow,
  title,
  subtitle,
  compact,
}: HeaderBlockProps) {
  const {height, width} = useWindowDimensions();
  const small = height < 670 || width < 350;

  return (
    <View
      style={[styles.wrap, compact && styles.compact, small && styles.small]}>
      <Text style={[styles.eyebrow, small && styles.eyebrowSmall]}>
        {eyebrow}
      </Text>
      <Text
        numberOfLines={small ? 2 : compact ? 2 : 3}
        adjustsFontSizeToFit
        minimumFontScale={0.76}
        style={[
          styles.title,
          compact && styles.titleCompact,
          small && styles.titleSmall,
        ]}>
        {title}
      </Text>
      {subtitle ? (
        <Text style={[styles.subtitle, small && styles.subtitleSmall]}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingTop: 70,
    paddingBottom: 18,
  },
  compact: {
    paddingTop: 38,
    paddingBottom: 10,
  },
  small: {
    paddingTop: 28,
    paddingBottom: 8,
  },
  eyebrow: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 17,
    letterSpacing: 0,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  eyebrowSmall: {
    fontSize: 11,
    lineHeight: 15,
    marginBottom: 7,
  },
  title: {
    color: colors.white,
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 39,
    fontWeight: '700',
  },
  titleCompact: {
    fontSize: 27,
    lineHeight: 33,
  },
  titleSmall: {
    fontSize: 23,
    lineHeight: 28,
  },
  subtitle: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
  },
  subtitleSmall: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: 7,
  },
});
