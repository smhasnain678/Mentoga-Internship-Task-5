import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../services/weather';
import { MockDataService } from '../services/mock-data';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-search',
  imports: [FormsModule, NgFor],
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class SearchComponent {
  @Output() citySelected = new EventEmitter<string>();
  
  cityName: string = '';
  popularCities: string[] = [];

  constructor(
    private weatherService: WeatherService,
    private mockDataService: MockDataService
  ) {
    // Initialize with first 10 cities from mock data
    this.popularCities = this.mockDataService.getCities().slice(0, 10);
  }

  onSearch(event: Event) {
    event.preventDefault();
    if (this.cityName.trim()) {
      this.citySelected.emit(this.cityName);
    }
  }

  selectCity(city: string) {
    this.cityName = city;
    this.citySelected.emit(city);
  }
}
