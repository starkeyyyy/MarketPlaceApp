# MarketPlace Application

## Project Structure

```
MarketPlace/
  App.js                # Main entry point for the React Native app
  app.json              # App configuration
  index.js              # App bootstrap
  package.json          # Project dependencies and scripts
  assets/               # Images and icons used in the app
    adaptive-icon.png
    favicon.png
    icon.png
    splash-icon.png
  data/
    mockData.js         # Sample/mock data for development
  src/
    navigation/
      AppNavigator.js   # Navigation setup for screens
    screens/
      ChatsScreen.js
      CustomerChatsScreen.js
      CustomerOrdersScreen.js
      OrdersScreen.js
      SearchScreen.js
      SignupScreen.js
      UploadScreen.js
```

## Overview
- **MarketPlace/**: Frontend React Native application for users and agents.
  - Contains screens for chat, orders, search, signup, and uploads.
  - Navigation is managed in `src/navigation/AppNavigator.js`.
  - Assets and mock data are organized for easy development.
- **MarketServer/**: Backend FastAPI server.
  - Handles authentication, agent services, and other backend logic.
  - Services are modularized in the `services/` folder for maintainability.

## How to Get Started
1. **Frontend**
   - Install dependencies:
     ```sh
     npm install
     ```
   - Start the app:
     ```sh
     npx expo start
     ```


## Contribution
- Always read `CONTRIBUTING.md` before making changes.
- Branch from `development` for all updates.

## Notes
- Keep frontend and backend code organized in their respective folders.
- Add new screens or services as needed, following the existing structure.

---
This project aims to provide a scalable marketplace platform with a clean separation between frontend and backend codebases.