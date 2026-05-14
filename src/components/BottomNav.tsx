import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {colors, platformInsets, shadow} from '../theme/tokens';
import type {TabKey} from '../types/content';

type BottomNavProps = {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
};

const tabs: {key: TabKey; icon: string}[] = [
  {key: 'locations', icon: '📍'},
  {key: 'articles', icon: '📖'},
  {key: 'map', icon: '🗺️'},
  {key: 'favorites', icon: '💛'},
  {key: 'questionnaire', icon: '❔'},
  {key: 'stories', icon: '🖼️'},
];

export function BottomNav({activeTab, onChange}: BottomNavProps) {
  const {height, width} = useWindowDimensions();
  const small = height < 670 || width < 350;

  return (
    <View
      style={[styles.wrap, small && styles.wrapSmall]}
      pointerEvents="box-none">
      <View style={[styles.panel, small && styles.panelSmall]}>
        {tabs.map(tab => {
          const active = activeTab === tab.key;
          return (
            <Pressable
              accessibilityRole="button"
              key={tab.key}
              onPress={() => onChange(tab.key)}
              style={[
                styles.item,
                small && styles.itemSmall,
                active && styles.itemActive,
              ]}>
              <Text
                style={[
                  styles.icon,
                  small && styles.iconSmall,
                  active && styles.iconActive,
                ]}>
                {tab.icon}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: platformInsets.navBottom,
    alignItems: 'center',
  },
  wrapSmall: {
    left: 14,
    right: 14,
  },
  panel: {
    width: '100%',
    minHeight: 66,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    backgroundColor: 'rgba(10, 11, 13, 0.84)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 9,
    ...shadow,
  },
  panelSmall: {
    minHeight: 56,
    borderRadius: 22,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },
  item: {
    flex: 1,
    maxWidth: 48,
    height: 46,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  itemSmall: {
    maxWidth: 40,
    height: 40,
    borderRadius: 15,
  },
  itemActive: {
    backgroundColor: 'rgba(47, 140, 255, 0.18)',
    borderColor: 'rgba(47, 140, 255, 0.6)',
  },
  icon: {
    fontSize: 22,
    opacity: 0.7,
  },
  iconSmall: {
    fontSize: 19,
  },
  iconActive: {
    opacity: 1,
    color: colors.active,
  },
});
