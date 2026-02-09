import { Component } from '@angular/core';
import { Header } from './header/header';
import { SearchComponent } from './search/search';
import { ForecastComponent } from './forecast/forecast';
import { FooterComponent } from './footer/footer';
import { WeatherService } from './services/weather';

@Component({
  selector: 'app-root',
  imports: [Header, SearchComponent, ForecastComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'wander-easy-weather-app';
  
  // Weather data properties
  currentWeather: any = null;
  forecastWeather: any[] = [];
  selectedCity: string = '';
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(private weatherService: WeatherService) {}

  onCitySelected(city: string) {
    this.selectedCity = city;
    this.isLoading = true;
    this.errorMessage = '';
    
    // Fetch current weather
    this.weatherService.getCurrentWeather(city).subscribe({
      next: (data: any) => {
        this.currentWeather = data;
        
        // Fetch forecast data
        this.weatherService.getForecast(city).subscribe({
          next: (forecastData: any) => {
            // Process forecast data to get daily forecasts
            this.forecastWeather = this.processForecastData(forecastData);
            this.isLoading = false;
          },
          error: (err: any) => {
            this.errorMessage = 'Error fetching forecast data';
            this.isLoading = false;
            console.error('Forecast error:', err);
          }
        });
      },
      error: (err: any) => {
        this.errorMessage = 'City not found. Please try again.';
        this.isLoading = false;
        console.error('Weather error:', err);
      }
    });
  }

  processForecastData(forecastData: any): any[] {
    // Group forecast data by day (every 8th entry is roughly 24 hours apart)
    const dailyForecasts = [];
    for (let i = 0; i < forecastData.list.length; i += 8) {
      dailyForecasts.push(forecastData.list[i]);
    }
    return dailyForecasts.slice(0, 5); // Return 5 days
  }
}
