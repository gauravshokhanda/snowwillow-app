import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  SafeAreaView,
  RefreshControl,
  Platform,
  Linking, // use RN Linking for simplicity
} from 'react-native';
import { WebView } from 'react-native-webview';
import { StatusBar } from 'expo-status-bar';

const HOME_URL = 'https://www.snowillow.com/upload/absotemp-climate-control-inc/';
const IN_SCOPE = (url) => url.startsWith(HOME_URL);

// File types you want to hand off to Safari/Files on iOS
const DOWNLOAD_EXT_REGEX = /\.(pdf|docx?|xlsx?|zip|rar|pptx?)$/i;

export default function App() {
  const [refreshing, setRefreshing] = useState(false);
  const webViewRef = useRef(null);

  const handleShouldStartLoadWithRequest = useCallback((request) => {
    const url = request?.url ?? '';

    // Ignore about:blank (often emitted by target=_blank)
    if (!url || url === 'about:blank') return false;

    // Allow in-scope pages to load inside WebView
    if (IN_SCOPE(url)) {
      // If it's a direct file link on iOS, open externally
      if (Platform.OS === 'ios' && DOWNLOAD_EXT_REGEX.test(url)) {
        Linking.openURL(url).catch((err) => {
          console.warn('Failed to open file URL:', err);
        });
        return false;
      }
      return true;
    }

    // Special schemes
    if (url.startsWith('mailto:') || url.startsWith('tel:') || url.startsWith('sms:') || url.startsWith('geo:')) {
      Linking.openURL(url).catch((err) => console.warn('Failed to open URL:', err));
      return false;
    }

    // External URLs → open in Safari
    Linking.openURL(url).catch((err) => {
      console.warn('Failed to open external URL:', err);
      Alert.alert('Error', 'Unable to open link');
    });
    return false;
  }, []);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    webViewRef.current?.reload();
  }, []);

  const handleLoadEnd = useCallback(() => setRefreshing(false), []);

  const handleError = useCallback((syntheticEvent) => {
    const { nativeEvent } = syntheticEvent || {};
    console.warn('WebView error:', nativeEvent);
    setRefreshing(false);
    Alert.alert(
      'Connection Error',
      'Unable to load the website. Please check your internet connection.',
      [
        { text: 'Retry', onPress: handleRefresh },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  }, [handleRefresh]);

  // Android-only: onFileDownload is supported on Android; iOS handled in shouldStart
  const handleFileDownload = useCallback(({ nativeEvent }) => {
    const url = nativeEvent?.downloadUrl || nativeEvent?.url;
    if (!url) return;
    Linking.openURL(url).catch((err) => console.warn('Failed to open download URL:', err));
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.webViewContainer}>
        <WebView
          ref={webViewRef}
          source={{ uri: HOME_URL }}
          style={styles.webView}
          onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
          onLoadEnd={handleLoadEnd}
          onError={handleError}
          startInLoadingState
          allowsBackForwardNavigationGestures
          setSupportMultipleWindows={false}
          // Pull-to-refresh: native on iOS; manual on Android if you add it later
          pullToRefreshEnabled={Platform.OS === 'ios'}
          refreshControl={
            Platform.OS === 'ios' ? (
              <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor="#007AFF" />
            ) : undefined
          }
          // Security & performance
          javaScriptEnabled
          domStorageEnabled
          sharedCookiesEnabled
          allowsInlineMediaPlayback
          mediaPlaybackRequiresUserAction={false}
          cacheEnabled
          // Downloads (Android)
          onFileDownload={Platform.OS === 'android' ? handleFileDownload : undefined}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  webViewContainer: { flex: 1 },
  webView: { flex: 1 },
});
