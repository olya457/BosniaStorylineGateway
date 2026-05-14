import {Platform} from 'react-native';

export const colors = {
  ink: '#061325',
  night: '#071b34',
  navy: '#0b2b59',
  panel: 'rgba(8, 31, 64, 0.92)',
  panelSoft: 'rgba(16, 50, 95, 0.82)',
  glass: 'rgba(255, 255, 255, 0.12)',
  border: 'rgba(226, 174, 65, 0.34)',
  gold: '#e0ad37',
  goldSoft: '#f1c557',
  white: '#fff9ee',
  text: '#f7eddb',
  muted: '#b9a98f',
  faint: 'rgba(247, 237, 219, 0.66)',
  active: '#2f8cff',
  danger: '#b8372d',
  success: '#3f9e6d',
  black: '#03070d',
};

export const fonts = {
  display: Platform.select({
    ios: 'Georgia',
    android: 'serif',
    default: 'serif',
  }),
  body: Platform.select({
    ios: 'Avenir Next',
    android: 'sans',
    default: 'System',
  }),
};

export const platformInsets = {
  screenTop: Platform.OS === 'android' ? 30 : 0,
  screenBottom: Platform.OS === 'android' ? 30 : 0,
  navBottom: Platform.OS === 'ios' ? 20 : 30,
};

export const shadow = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 14},
    shadowOpacity: 0.35,
    shadowRadius: 22,
  },
  android: {
    elevation: 12,
  },
  default: {},
});
