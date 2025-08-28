# MyWebApp - Expo WebView Wrapper

A production-ready Expo React Native app that wraps your website in a native iOS application with WebView.

## Features

- 🌐 Full-screen WebView for your website
- 🔒 Domain restriction (external links open in Safari)
- 📱 iOS pull-to-refresh support
- 🔄 Safe area handling for notch/status bar
- 📸 Camera and microphone permissions ready
- 🔗 Deep linking support with custom URL scheme
- 📦 Production-ready configuration

## Quick Start

### Development with Expo Go

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Scan QR code with Expo Go app on your iOS device
```

### Configuration

1. **Update your domain**: Edit `App.js` and replace `HOME_URL` with your actual website URL:
   ```javascript
   const HOME_URL = 'https://your-actual-domain.com';
   ```

2. **Update app identifiers**: Edit `app.json` and update:
   - `name`: Your app display name
   - `slug`: Your app slug for Expo
   - `ios.bundleIdentifier`: Your iOS bundle ID
   - `scheme`: Your custom URL scheme

### Building for Production

#### Option 1: EAS Build (Recommended)

```bash
# Install EAS CLI globally
npm install -g @expo/eas-cli

# Configure EAS (first time only)
eas build:configure

# Build for iOS App Store
eas build --platform ios
```

#### Option 2: Local Build with Xcode

```bash
# Generate native iOS project
npx expo prebuild

# Open in Xcode
open ios/*.xcworkspace

# In Xcode:
# 1. Select your development team
# 2. Update bundle identifier if needed
# 3. Product → Archive
# 4. Distribute App → App Store Connect
```

## Configuration Notes

### App Transport Security (ATS)

The current configuration allows all HTTP connections for development. For production, consider restricting this:

```json
"NSAppTransportSecurity": {
  "NSExceptionDomains": {
    "your-domain.com": {
      "NSExceptionAllowsInsecureHTTPLoads": true,
      "NSExceptionMinimumTLSVersion": "1.0",
      "NSIncludesSubdomains": true
    }
  }
}
```

### Permissions

Pre-configured permissions include:
- Camera access (NSCameraUsageDescription)
- Microphone access (NSMicrophoneUsageDescription)

Remove unused permissions from `app.json` if your website doesn't require them.

## App Store Submission

1. **Test thoroughly**: Use TestFlight for beta testing
2. **App Store guidelines**: Ensure your website content complies with App Store guidelines
3. **Metadata**: Prepare app description, keywords, and screenshots
4. **Privacy policy**: Required if your website collects user data

## Troubleshooting

### Common Issues

**WebView not loading:**
- Check internet connection
- Verify your domain URL is correct and accessible
- Check ATS settings for HTTPS requirements

**External links not opening:**
- Ensure Safari is installed on the device
- Check that the URL scheme is properly formatted

**Build fails:**
- Update to latest Expo SDK: `npx expo install --fix`
- Clear cache: `npx expo start --clear`

### Support

- [Expo Documentation](https://docs.expo.dev/)
- [React Native WebView](https://github.com/react-native-webview/react-native-webview)
- [EAS Build Documentation](https://docs.expo.dev/build/introduction/)

## License

MIT