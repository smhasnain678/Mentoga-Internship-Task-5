# WanderEasy Weather App - Configuration Guide

## Angular Configuration

### Project Setup
```bash
npm install -g @angular/cli
ng new wander-easy-weather-app --routing=true --style=scss
cd wander-easy-weather-app
```

### Dependencies Installation
```bash
npm install bootstrap jquery popper.js
```

### Angular Configuration (angular.json)
```json
{
  "projects": {
    "wander-easy-weather-app": {
      "architect": {
        "build": {
          "options": {
            "styles": [
              "node_modules/bootstrap/dist/css/bootstrap.min.css",
              "src/styles.scss"
            ],
            "scripts": [
              "node_modules/jquery/dist/jquery.min.js",
              "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
            ]
          }
        }
      }
    }
  }
}
```

### App Configuration (app.config.ts)
```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient()
  ]
};
```

## API Configuration

### OpenWeatherMap API Integration

#### Weather Service (src/app/services/weather.service.ts)
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private apiKey = 'YOUR_API_KEY'; // Replace with your OpenWeatherMap API key
  private baseUrl = 'https://api.openweathermap.org/data/2.5';
  
  constructor(private http: HttpClient) { }

  getCurrentWeather(city: string) {
    const url = `${this.baseUrl}/weather?q=${city}&appid=${this.apiKey}&units=metric`;
    return this.http.get(url);
  }

  getForecast(city: string) {
    const url = `${this.baseUrl}/forecast?q=${city}&appid=${this.apiKey}&units=metric`;
    return this.http.get(url);
  }
}
```

### API Key Setup
1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Navigate to your account dashboard
3. Copy your API key
4. Replace `'YOUR_API_KEY'` in the WeatherService with your actual API key

### API Endpoints Used
- Current Weather: `https://api.openweathermap.org/data/2.5/weather`
- 5-Day Forecast: `https://api.openweathermap.org/data/2.5/forecast`

### API Parameters
- `q`: City name (e.g., "London")
- `appid`: Your API key
- `units`: Measurement units (metric for Celsius)

## Environment Configuration

### Environment Variables
Create environment files for different environments:

#### Development (.env.development)
```
OPENWEATHER_API_KEY=your_development_api_key_here
```

#### Production (.env.production)
```
OPENWEATHER_API_KEY=your_production_api_key_here
```

### Environment Service Implementation
```typescript
// environment.service.ts
@Injectable({
  providedIn: 'root'
})
export class EnvironmentService {
  private env = {
    production: false,
    openWeatherApiKey: 'YOUR_API_KEY'
  };

  getEnv(): any {
    return this.env;
  }
}
```

## Component Configuration

### Header Component
- Located at: `src/app/header/header.component.ts`
- Features: Branding, navigation, hero section

### Search Component
- Located at: `src/app/search/search.component.ts`
- Features: City search, popular destinations

### Forecast Component
- Located at: `src/app/forecast/forecast.component.ts`
- Features: Current weather display, 5-day forecast

### Routing Configuration
```typescript
// app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/weather', pathMatch: 'full' },
  { path: 'weather', component: WeatherComponent },
  { path: 'cities', component: CitiesListComponent },
  { path: '**', redirectTo: '/weather' }
];
```

## Build and Deployment Configuration

### Azure Static Web Apps
1. Create a `staticwebapp.config.json` file:
```json
{
  "routes": [
    {
      "route": "/*",
      "serve": "/index.html",
      "statusCode": 200
    }
  ],
  "navigationFallback": {
    "rewrite": "/index.html",
    "exclude": ["/images/*", "/css/*", "/js/*"]
  }
}
```

### Build Command
```bash
ng build --configuration production
```

### Deployment Files
- Build output: `dist/wander-easy-weather-app/browser/`
- Deploy to Azure Static Web Apps via GitHub Actions

## Security Considerations

### API Key Protection
- Store API keys in environment variables
- Never commit API keys to version control
- Use Azure Key Vault for production deployments

### CORS Configuration
- Configure CORS in Angular proxy settings if needed
- Proxy configuration example (`proxy.conf.json`):
```json
{
  "/api/*": {
    "target": "https://api.openweathermap.org",
    "secure": true,
    "changeOrigin": true
  }
}
```

## Performance Optimization

### Lazy Loading
- Implement lazy loading for secondary modules
- Use Angular's built-in lazy loading capabilities

### Bundle Optimization
- Enable tree shaking
- Use Angular's built-in optimization flags
- Implement service worker for caching

## Testing Configuration

### Unit Tests
- Jasmine and Karma for unit testing
- Run with: `ng test`

### E2E Tests
- Cypress or Protractor for end-to-end testing
- Run with: `ng e2e`