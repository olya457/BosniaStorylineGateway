import React, {useEffect, useMemo, useState} from 'react';
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import MapView, {
  Marker,
  PROVIDER_GOOGLE,
  type MapStyleElement,
} from 'react-native-maps';
import {AppBackground} from '../components/AppBackground';
import {CircleButton} from '../components/Buttons';
import {HeaderBlock} from '../components/HeaderBlock';
import {locations} from '../data/content';
import {colors, fonts, platformInsets, shadow} from '../theme/tokens';
import type {LocationItem} from '../types/content';

type MapScreenProps = {
  selectedLocationId?: string;
  onOpenLocation: (location: LocationItem) => void;
};

const bosniaRegion = {
  latitude: 43.86,
  longitude: 17.88,
  latitudeDelta: 1.85,
  longitudeDelta: 1.85,
};

const mapStyle: MapStyleElement[] = [
  {elementType: 'geometry', stylers: [{color: '#071b34'}]},
  {elementType: 'labels.text.fill', stylers: [{color: '#c0ae8d'}]},
  {elementType: 'labels.text.stroke', stylers: [{color: '#071b34'}]},
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{color: '#041124'}],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{color: '#102f55'}],
  },
  {
    featureType: 'poi',
    elementType: 'geometry',
    stylers: [{color: '#0b2547'}],
  },
];

export function MapScreen({
  selectedLocationId,
  onOpenLocation,
}: MapScreenProps) {
  const {height, width} = useWindowDimensions();
  const compact = height < 720 || width < 360;
  const small = height < 670 || width < 350;
  const [selectedId, setSelectedId] = useState<string | undefined>(
    selectedLocationId,
  );

  useEffect(() => {
    if (selectedLocationId) {
      setSelectedId(selectedLocationId);
    }
  }, [selectedLocationId]);

  const selected = useMemo(
    () =>
      selectedId
        ? locations.find(location => location.id === selectedId)
        : undefined,
    [selectedId],
  );

  return (
    <AppBackground image={undefined} overlayOpacity={0.2}>
      <View
        style={[
          styles.wrap,
          compact && styles.wrapCompact,
          small && styles.wrapSmall,
        ]}>
        <HeaderBlock
          eyebrow="Interactive Map"
          title="Bosnia and Herzegovina"
          compact={compact}
        />
        <View
          style={[
            styles.mapShell,
            compact && styles.mapShellCompact,
            small && styles.mapShellSmall,
          ]}>
          <MapView
            provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
            style={StyleSheet.absoluteFill}
            customMapStyle={mapStyle}
            initialRegion={bosniaRegion}
            showsCompass={false}
            showsUserLocation={false}
            toolbarEnabled={false}>
            {locations.map(location => (
              <Marker
                key={location.id}
                coordinate={location.coordinates}
                title={location.title}
                description={location.tag}
                onPress={() => setSelectedId(location.id)}>
                <View
                  style={[
                    styles.marker,
                    selected?.id === location.id && styles.markerActive,
                    {borderColor: location.accent},
                  ]}>
                  <View
                    style={[
                      styles.markerCore,
                      {backgroundColor: location.accent},
                    ]}
                  />
                </View>
              </Marker>
            ))}
          </MapView>
        </View>
        {selected ? (
          <View style={styles.centerOverlay} pointerEvents="box-none">
            <View
              style={[
                styles.selectedCard,
                compact && styles.selectedCardCompact,
                small && styles.selectedCardSmall,
              ]}>
              <Image
                source={selected.image}
                resizeMode="cover"
                style={[
                  styles.selectedImage,
                  compact && styles.selectedImageCompact,
                  small && styles.selectedImageSmall,
                ]}
              />
              <Pressable
                accessibilityRole="button"
                onPress={() => setSelectedId(undefined)}
                style={({pressed}) => [
                  styles.closeButton,
                  pressed && styles.closeButtonPressed,
                ]}>
                <Text style={styles.closeText}>✕</Text>
              </Pressable>
              <View style={styles.selectedBody}>
                <Text style={styles.selectedMeta}>📍 {selected.tag}</Text>
                <Text
                  numberOfLines={2}
                  adjustsFontSizeToFit
                  minimumFontScale={0.82}
                  style={[
                    styles.selectedTitle,
                    small && styles.selectedTitleSmall,
                  ]}>
                  {selected.title}
                </Text>
                <Text
                  numberOfLines={small ? 2 : 3}
                  style={[
                    styles.selectedText,
                    small && styles.selectedTextSmall,
                  ]}>
                  {selected.shortDescription}
                </Text>
                <CircleButton
                  icon="➡️"
                  onPress={() => onOpenLocation(selected)}
                  style={styles.openButton}
                />
              </View>
            </View>
          </View>
        ) : null}
      </View>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    paddingHorizontal: 26,
    paddingBottom: 118 + platformInsets.navBottom,
  },
  wrapCompact: {
    paddingHorizontal: 18,
    paddingBottom: 104 + platformInsets.navBottom,
  },
  wrapSmall: {
    paddingHorizontal: 14,
    paddingBottom: 92 + platformInsets.navBottom,
  },
  mapShell: {
    flex: 1,
    minHeight: 330,
    borderRadius: 26,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.night,
  },
  mapShellCompact: {
    minHeight: 260,
    borderRadius: 22,
  },
  mapShellSmall: {
    minHeight: 196,
    borderRadius: 18,
  },
  marker: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(6, 19, 37, 0.7)',
  },
  markerActive: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(224, 173, 55, 0.22)',
  },
  markerCore: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  selectedCard: {
    width: '100%',
    maxWidth: 350,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: 'rgba(47, 140, 255, 0.34)',
    ...shadow,
  },
  selectedCardCompact: {
    maxWidth: 318,
    borderRadius: 18,
  },
  selectedCardSmall: {
    maxWidth: 282,
    borderRadius: 16,
  },
  centerOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 26,
    paddingBottom: 44 + platformInsets.navBottom,
  },
  selectedImage: {
    width: '100%',
    height: 172,
  },
  selectedImageCompact: {
    height: 138,
  },
  selectedImageSmall: {
    height: 112,
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(4, 8, 14, 0.82)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.38)',
  },
  closeButtonPressed: {
    opacity: 0.78,
    transform: [{scale: 0.96}],
  },
  closeText: {
    color: colors.white,
    fontFamily: fonts.body,
    fontSize: 18,
    lineHeight: 22,
    fontWeight: '800',
  },
  selectedBody: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 16,
  },
  selectedMeta: {
    color: colors.gold,
    fontFamily: fonts.body,
    fontSize: 12,
    marginBottom: 5,
  },
  selectedTitle: {
    color: colors.white,
    fontFamily: fonts.display,
    fontSize: 23,
    lineHeight: 28,
    fontWeight: '700',
  },
  selectedTitleSmall: {
    fontSize: 20,
    lineHeight: 25,
  },
  selectedText: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
    paddingRight: 52,
  },
  selectedTextSmall: {
    fontSize: 12,
    lineHeight: 17,
  },
  openButton: {
    position: 'absolute',
    right: 14,
    bottom: 16,
    width: 42,
    height: 42,
    borderRadius: 15,
  },
});
