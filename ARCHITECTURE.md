# WanderEasy Weather App Architecture

## Overview
The WanderEasy Weather App is a modern Angular application designed to provide weather forecasts for 50+ destinations worldwide. The app follows a component-based architecture with clean separation of concerns.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    WANDEREASY WEATHER APP                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │   HEADER        │  │   SEARCH        │  │   FORECAST      │ │
│  │   COMPONENT     │  │   COMPONENT     │  │   COMPONENT     │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
│              │                 │                      │         │
│              │                 │                      │         │
│              └─────────────────┼──────────────────────┘         │
│                                │                               │
│              ┌─────────────────▼─────────────────┐             │
│              │         APP COMPONENT           │             │
│              │                                 │             │
│              │  ┌─────────────────────────────┐ │             │
│              │  │   WEATHER SERVICE         │ │             │
│              │  │                           │ │             │
│              │  │  ┌───────────────────────┐ │ │             │
│              │  │  │   HTTP CLIENT         │ │ │             │
│              │  │  │   (OpenWeatherMap)    │ │ │             │
│              │  │  └───────────────────────┘ │ │             │
│              │  └─────────────────────────────┘ │             │
│              └───────────────────────────────────┘             │
│                                                                 │
│  ┌─────────────────┐                                           │
│  │   FOOTER        │                                           │
│  │   COMPONENT     │                                           │
│  └─────────────────┘                                           │
└─────────────────────────────────────────────────────────────────┘
```

## Component Structure

### 1. Header Component
- Displays the WanderEasy brand
- Navigation menu
- Hero section with tagline

### 2. Search Component
- City search input
- Popular destinations buttons
- Emits city selection event

### 3. Forecast Component
- Displays current weather
- Shows 5-day forecast
- Handles loading/error states

### 4. Footer Component
- Company information
- Quick links
- Contact information

### 5. App Component
- Main orchestrator
- Manages state between components
- Handles API calls via WeatherService

## Service Layer

### WeatherService
- Handles API communication with OpenWeatherMap
- Provides methods for current weather and forecast data
- Manages API keys and endpoints

### MockDataService
- Provides list of 50 cities for the travel agency
- Used for demo and testing purposes

## Data Flow

1. User enters city name in Search Component
2. Search Component emits citySelected event
3. App Component receives event and calls WeatherService
4. WeatherService fetches data from OpenWeatherMap API
5. App Component updates state with received data
6. Forecast Component displays the weather information

## Technologies Used

- Angular 18+
- Bootstrap 5
- OpenWeatherMap API
- RxJS for reactive programming
- TypeScript
- SCSS for styling

## Deployment

- Azure Static Web Apps
- Built with Angular CLI
- Responsive design for all devices