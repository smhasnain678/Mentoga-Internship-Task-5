import { Component } from '@angular/core';
import { MockDataService } from '../services/mock-data';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-cities-list',
  imports: [NgFor],
  templateUrl: './cities-list.html',
  styleUrl: './cities-list.scss',
})
export class CitiesList {
  cities: string[] = [];

  constructor(private mockDataService: MockDataService) {
    this.cities = this.mockDataService.getCities();
  }

  selectCity(city: string) {
    // Emit event to parent component or navigate to weather view
    console.log('Selected city:', city);
  }
}
