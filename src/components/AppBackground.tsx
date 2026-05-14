import React from 'react';
import {
  ImageBackground,
  ImageSourcePropType,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import {assets} from '../assets';
import {platformInsets} from '../theme/tokens';

type AppBackgroundProps = {
  children: React.ReactNode;
  image?: ImageSourcePropType;
  overlayOpacity?: number;
  contentStyle?: StyleProp<ViewStyle>;
};

export function AppBackground({
  children,
  image = assets.appBackground,
  overlayOpacity = 0.48,
  contentStyle,
}: AppBackgroundProps) {
  return (
    <ImageBackground source={image} style={styles.root} resizeMode="cover">
      <View
        style={[
          StyleSheet.absoluteFillObject,
          {backgroundColor: `rgba(2, 9, 18, ${overlayOpacity})`},
        ]}
      />
      <View style={[styles.content, contentStyle]}>{children}</View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#061325',
  },
  content: {
    flex: 1,
    paddingTop: platformInsets.screenTop,
    paddingBottom: platformInsets.screenBottom,
  },
});
