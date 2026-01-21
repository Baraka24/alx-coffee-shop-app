# ALX Coffee Shop App

A beautiful, modern React Native (Expo) coffee shop application with TypeScript, featuring a complete ordering flow from onboarding to delivery tracking.

## 🚀 Features

### Core Functionality
- **Onboarding Screen**: Welcome screen with coffee-themed introduction
- **Home Screen**: Browse coffee selection with categories and search
- **Detail Item Screen**: View coffee details, select size, and customize order  
- **Order Screen**: Review order, select delivery method, and payment options
- **Delivery Screen**: Real-time delivery tracking with courier information

### UI/UX Design
- Clean, modern coffee shop theme with warm brown color palette
- Responsive design optimized for mobile devices
- Smooth navigation animations and transitions
- Professional typography and consistent spacing
- Coffee cup icons and visual elements throughout

### Technical Features
- **TypeScript**: Fully typed for better development experience
- **React Navigation**: Stack navigation with smooth transitions
- **Component Architecture**: Reusable UI components (Button, Card, Header, etc.)
- **State Management**: React hooks for local state management
- **Theme System**: Consistent color palette and typography
- **Mock Data**: Realistic coffee menu with prices and descriptions

## 📱 Screen Flow

1. **Onboarding** → Get Started button → **Home**
2. **Home** → Select coffee item → **Detail Item** 
3. **Detail Item** → Buy Now button → **Order**
4. **Order** → Complete order → **Delivery**
5. **Delivery** → Back to Home (order complete)

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v20+ recommended)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator or Android Emulator (optional)

### Installation
```bash
# Clone or download the project
cd alx-coffee-shop-app

# Install dependencies
npm install

# Start the development server
npm start
```

### Running the App
```bash
# Start Metro bundler
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator  
npm run android

# Run on web browser
npm run web
```

## 📂 Project Structure

```
alx-coffee-shop-app/
├── app/
│   ├── _layout.tsx              # Root layout with navigation
│   ├── coffee-app.tsx           # Main coffee app stack navigator
│   └── (tabs)/
│       └── index.tsx            # Entry point that redirects to coffee app
├── screens/
│   ├── OnboardingScreen.tsx     # Welcome/intro screen
│   ├── HomeScreen.tsx           # Coffee menu and categories
│   ├── DetailItemScreen.tsx     # Coffee details and customization
│   ├── OrderScreen.tsx          # Order review and payment
│   └── DeliveryScreen.tsx       # Delivery tracking
├── components/
│   └── ui/
│       ├── Button.tsx           # Reusable button component
│       ├── Card.tsx             # Reusable card component
│       ├── Header.tsx           # App header with time/navigation
│       └── CoffeeCard.tsx       # Coffee item display card
├── constants/
│   └── theme.ts                 # Colors, typography, spacing
├── data/
│   └── coffeeData.ts            # Mock coffee menu data
├── types/
│   └── index.ts                 # TypeScript type definitions
└── assets/
    └── images/                  # App icons and images
```

## 🎨 Design System

### Color Palette
- **Primary**: `#D2691E` (Chocolate Brown)
- **Secondary**: `#8B4513` (Saddle Brown) 
- **Accent**: `#CD853F` (Peru)
- **Background**: `#F5F5DC` (Beige)
- **Surface**: `#FFFFFF` (White)

### Typography
- **Headers**: Bold system fonts (28px, 24px, 20px)
- **Body Text**: Regular system fonts (16px, 14px)
- **Buttons**: Semi-bold system fonts (16px)

### Components
- **Buttons**: Rounded corners, multiple variants (primary, secondary, outline)
- **Cards**: Elevated surfaces with shadows and rounded corners
- **Headers**: Consistent time display and navigation elements

## 📱 Screen Details

### Onboarding Screen
- Coffee-themed welcome message
- Large call-to-action button
- Smooth transition to home screen

### Home Screen  
- Location display (Bilzen, Tanjungbalai)
- Search functionality for coffee items
- Category filters (All Coffee, Machiatto, Latte, Americano)
- Grid layout of coffee cards with prices and ratings

### Detail Item Screen
- Large coffee image placeholder
- Hot/Ice temperature toggle
- Expandable description with "Read More"
- Size selector (S, M, L) with price updates
- Prominent "Buy Now" button

### Order Screen
- Delivery method selection (Deliver/Pick Up)
- Editable delivery address
- Order summary with itemized pricing
- Payment method selection (Cash/Card)
- Order total calculation with taxes and fees

### Delivery Screen
- Animated delivery progress indicator
- Countdown timer (10 minutes)
- Order details summary
- Courier information with contact options
- Real-time status updates

## 🔧 Development

### Available Scripts
```bash
npm start          # Start Expo development server
npm run android    # Run on Android device/emulator
npm run ios        # Run on iOS device/simulator  
npm run web        # Run in web browser
npm run lint       # Run ESLint
```

### Key Technologies
- **React Native**: Cross-platform mobile framework
- **Expo**: Development platform and build tools
- **TypeScript**: Type-safe JavaScript development
- **React Navigation**: Navigation library for React Native
- **React Hooks**: Modern React state management
- **Expo Vector Icons**: Icon library

### Code Style
- Functional components with React hooks
- TypeScript interfaces for type safety
- Consistent file naming conventions
- Modular component architecture
- Clean, commented code

## 📈 Future Enhancements

### Potential Features
- User authentication and profiles
- Real-time order tracking with maps
- Push notifications for order status
- Loyalty program and rewards
- Multiple payment gateway integration  
- Coffee customization (milk type, sweetness level)
- Order history and favorites
- Social sharing functionality
- Dark mode theme support
- Offline functionality

### Technical Improvements
- Redux or Zustand for global state management
- API integration for real coffee shop data
- Image upload and optimization
- Performance monitoring and analytics
- Automated testing suite
- CI/CD pipeline setup

## 🤝 Contributing

This is a demonstration project showcasing modern React Native development practices. Feel free to use it as a reference or starting point for your own coffee shop application.

## 📄 License

This project is for educational and demonstration purposes. Feel free to use and modify as needed.

---

**Built with ❤️ and ☕ using React Native & Expo**