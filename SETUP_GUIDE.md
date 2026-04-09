# Farmer Agri App - Complete Setup Guide

This guide will help you set up and run the Farmer Agri App on your local machine.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Flutter Setup](#flutter-setup)
3. [Backend Setup](#backend-setup)
4. [Firebase Configuration](#firebase-configuration)
5. [Running the Application](#running-the-application)
6. [Troubleshooting](#troubleshooting)

## Prerequisites

### Required Software
- **Flutter SDK**: Version 3.0 or higher
  - Download from: https://flutter.dev/docs/get-started/install
- **Dart SDK**: Comes with Flutter
- **Node.js**: Version 16.x or higher
  - Download from: https://nodejs.org/
- **MongoDB**: Version 5.x or higher
  - Download from: https://www.mongodb.com/try/download/community
- **Android Studio** (for Android development)
  - Download from: https://developer.android.com/studio
- **Xcode** (for iOS development, macOS only)
  - Download from Mac App Store
- **Git**: For version control
  - Download from: https://git-scm.com/

### API Keys Required
- **OpenWeatherMap API Key** (for weather data)
  - Sign up at: https://openweathermap.org/api
- **Firebase Project** (for authentication and notifications)
  - Create at: https://console.firebase.google.com/

## Flutter Setup

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/farmer_agri_app.git
cd farmer_agri_app
```

### Step 2: Install Flutter Dependencies
```bash
flutter pub get
```

### Step 3: Verify Flutter Installation
```bash
flutter doctor
```
Fix any issues reported by Flutter Doctor.

### Step 4: Create Assets Directories
```bash
mkdir -p assets/images
mkdir -p assets/icons
mkdir -p assets/animations
mkdir -p assets/models
mkdir -p assets/data
mkdir -p assets/fonts
```

## Backend Setup

### Step 1: Navigate to Backend Directory
```bash
cd backend
```

### Step 2: Install Node.js Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
```bash
cp .env.example .env
```

Edit the `.env` file with your configuration:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/farmer_agri_db
JWT_SECRET=your_super_secret_jwt_key_here_change_this
WEATHER_API_KEY=your_openweathermap_api_key_here
```

### Step 4: Create Uploads Directory
```bash
mkdir -p uploads
```

### Step 5: Start MongoDB
**On macOS/Linux:**
```bash
mongod
```

**On Windows:**
```bash
"C:\Program Files\MongoDB\Server\5.0\bin\mongod.exe"
```

### Step 6: Start the Backend Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The backend should now be running on http://localhost:3000

## Firebase Configuration

### Step 1: Create Firebase Project
1. Go to https://console.firebase.google.com/
2. Click "Add Project"
3. Enter project name: "farmer-agri-app"
4. Follow the setup wizard

### Step 2: Enable Firebase Services
1. **Authentication**:
   - Go to Authentication → Sign-in method
   - Enable Email/Password authentication

2. **Cloud Firestore**:
   - Go to Firestore Database
   - Click "Create database"
   - Start in test mode (for development)

3. **Cloud Messaging**:
   - Already enabled by default

### Step 3: Add Android App
1. In Firebase Console, click "Add app" → Android
2. **Android package name**: `com.example.farmer_agri_app`
3. Download `google-services.json`
4. Place it in: `android/app/google-services.json`

### Step 4: Add iOS App (macOS only)
1. In Firebase Console, click "Add app" → iOS
2. **iOS bundle ID**: `com.example.farmerAgriApp`
3. Download `GoogleService-Info.plist`
4. Place it in: `ios/Runner/GoogleService-Info.plist`

### Step 5: Update build.gradle (Android)
The `android/build.gradle` should include:
```gradle
buildscript {
    dependencies {
        classpath 'com.google.gms:google-services:4.4.0'
    }
}
```

## Running the Application

### Running on Android Emulator

1. **Start Android Emulator**:
   - Open Android Studio
   - Go to AVD Manager
   - Create/Start an emulator

2. **Run the app**:
```bash
cd farmer_agri_app  # Make sure you're in the Flutter project root
flutter run
```

### Running on iOS Simulator (macOS only)

1. **Start iOS Simulator**:
```bash
open -a Simulator
```

2. **Run the app**:
```bash
flutter run
```

### Running on Physical Device

**Android:**
1. Enable Developer Options on your Android device
2. Enable USB Debugging
3. Connect device via USB
4. Run: `flutter run`

**iOS:**
1. Connect iPhone/iPad via USB
2. Trust the computer on your device
3. In Xcode, sign the app with your Apple ID
4. Run: `flutter run`

## Testing the Complete System

### Step 1: Verify Backend is Running
```bash
curl http://localhost:3000/api/health
```
Should return: `{"status":"OK","message":"Server is running"}`

### Step 2: Test Login
Use demo credentials in the app:
- **Email**: farmer@demo.com
- **Password**: demo123

### Step 3: Test Features
1. **Home Screen**: Check if weather data loads
2. **Crop Disease**: Upload an image and check analysis
3. **Weather**: View forecast and recommendations
4. **Government Schemes**: Browse available schemes
5. **Settings**: Toggle dark mode

## Troubleshooting

### Flutter Issues

**Problem**: `flutter doctor` shows issues
**Solution**: Follow the specific recommendations from flutter doctor output

**Problem**: Dependencies not installing
**Solution**:
```bash
flutter clean
flutter pub get
```

**Problem**: Build fails on Android
**Solution**:
```bash
cd android
./gradlew clean
cd ..
flutter build apk
```

### Backend Issues

**Problem**: MongoDB connection error
**Solution**:
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in .env file
- Verify MongoDB is installed correctly

**Problem**: Port 3000 already in use
**Solution**:
- Change PORT in .env to another port (e.g., 3001)
- Update API base URL in Flutter app: `lib/services/api_service.dart`

**Problem**: npm install fails
**Solution**:
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

### Firebase Issues

**Problem**: Firebase initialization error
**Solution**:
- Verify google-services.json is in correct location
- Check package name matches in Firebase Console
- Run: `flutter clean && flutter pub get`

**Problem**: Notifications not working
**Solution**:
- Ensure Firebase Cloud Messaging is enabled
- Check notification permissions on device
- Verify FCM token is being generated (check logs)

### Common Runtime Errors

**Problem**: Weather data not loading
**Solution**:
- Check internet connection
- Verify WEATHER_API_KEY in backend .env
- Check backend server is running

**Problem**: Image upload fails
**Solution**:
- Ensure camera permissions are granted
- Check uploads directory exists in backend
- Verify backend server is accessible

**Problem**: Dark mode not persisting
**Solution**:
- Clear app data and restart
- Check shared_preferences package is installed

## Development Tips

1. **Hot Reload**: Press `r` in terminal while app is running
2. **Hot Restart**: Press `R` in terminal while app is running
3. **View Logs**: Use `flutter logs` to see detailed logs
4. **Debug Mode**: Run `flutter run --debug` for debugging
5. **Release Build**: Run `flutter build apk --release` for production

## API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints
- `POST /auth/login` - User authentication
- `POST /auth/register` - User registration
- `POST /crop/analyze` - Crop disease analysis
- `GET /weather` - Current weather
- `GET /schemes` - Government schemes

## Support

If you encounter any issues:
1. Check this troubleshooting guide
2. Review Flutter documentation: https://flutter.dev/docs
3. Check Node.js documentation: https://nodejs.org/docs
4. Create an issue on GitHub

## Next Steps

After successful setup:
1. Explore all app features
2. Test on different devices
3. Customize the theme and branding
4. Add your own content and data
5. Deploy to production

---

**Happy Farming! 🌾**
