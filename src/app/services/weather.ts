import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private apiKey = '0e9de26bc06bd8c05fc20a119205f2ec'; // Replace with your OpenWeatherMap API key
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

  // Method to get weather for multiple cities (for mock data purposes)
  getWeatherForCities(cities: string[]) {
    return cities.map(city => this.getCurrentWeather(city));
  }
}
