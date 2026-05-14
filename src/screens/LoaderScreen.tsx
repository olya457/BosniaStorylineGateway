import React, {useEffect} from 'react';
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import {WebView} from 'react-native-webview';
import {assets} from '../assets';
import {colors} from '../theme/tokens';

type LoaderScreenProps = {
  onDone: () => void;
};

const loaderHtml = `
  <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <style>
        html, body {
          margin: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at center, #0d2b54 0%, #061226 54%, #020610 100%);
          overflow: hidden;
        }
        .pulse {
          position: absolute;
          inset: 18px;
          border-radius: 28px;
          border: 1px solid rgba(255,255,255,0.08);
          animation: pulse 2.6s ease-in-out infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: .28; transform: scale(.98); }
          50% { opacity: .7; transform: scale(1); }
        }
      </style>
    </head>
    <body><div class="pulse"></div></body>
  </html>
`;

export function LoaderScreen({onDone}: LoaderScreenProps) {
  useEffect(() => {
    const timer = setTimeout(onDone, 5000);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <ImageBackground
      source={assets.loaderBackground}
      resizeMode="cover"
      style={styles.root}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />
      <View style={styles.logoShell}>
        <WebView
          originWhitelist={['*']}
          source={{html: loaderHtml}}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          style={styles.webView}
        />
        <Image
          source={assets.loaderLogo}
          resizeMode="contain"
          style={styles.logo}
        />
      </View>
      <ActivityIndicator
        color={colors.white}
        size="large"
        style={styles.indicator}
      />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.black,
  },
  logoShell: {
    width: 202,
    height: 202,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#041227',
  },
  webView: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
  },
  logo: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  indicator: {
    position: 'absolute',
    bottom: 78,
  },
});
