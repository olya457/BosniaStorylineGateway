import React from 'react';
import {ScrollView, StyleSheet, useWindowDimensions} from 'react-native';
import {AppBackground} from '../components/AppBackground';
import {ContentCard} from '../components/ContentCard';
import {HeaderBlock} from '../components/HeaderBlock';
import {locations} from '../data/content';
import {platformInsets} from '../theme/tokens';
import type {LocationItem} from '../types/content';

type LocationsScreenProps = {
  isFavorite: (id: string) => boolean;
  onFavorite: (location: LocationItem) => void;
  onShare: (location: LocationItem) => void;
  onOpen: (location: LocationItem) => void;
};

export function LocationsScreen({
  isFavorite,
  onFavorite,
  onShare,
  onOpen,
}: LocationsScreenProps) {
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
          eyebrow="Bosnia & Herzegovina"
          title="Historical Locations"
          compact={compact}
        />
        {locations.map(location => (
          <ContentCard
            key={location.id}
            title={location.title}
            tag={location.tag}
            description={location.shortDescription}
            image={location.image}
            meta={`📍 ${location.coordinates.latitude.toFixed(
              4,
            )}, ${location.coordinates.longitude.toFixed(4)}`}
            compact={compact}
            favorite={isFavorite(location.id)}
            onFavorite={() => onFavorite(location)}
            onShare={() => onShare(location)}
            onPress={() => onOpen(location)}
          />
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
});
