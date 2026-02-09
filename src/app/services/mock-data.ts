import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MockDataService {
  // 50 popular cities for WanderEasy travel agency
  cities: string[] = [
    'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix',
    'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose',
    'London', 'Birmingham', 'Manchester', 'Glasgow', 'Liverpool',
    'Paris', 'Marseille', 'Lyon', 'Toulouse', 'Nice',
    'Tokyo', 'Osaka', 'Kyoto', 'Yokohama', 'Sapporo',
    'Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide',
    'Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Al Ain',
    'Singapore', 'Hong Kong', 'Bangkok', 'Seoul', 'Kuala Lumpur',
    'Toronto', 'Montreal', 'Vancouver', 'Calgary', 'Ottawa',
    'Berlin', 'Hamburg', 'Munich', 'Frankfurt', 'Cologne'
  ];

  constructor() { }

  getCities(): string[] {
    return this.cities;
  }

  getRandomCity(): string {
    const randomIndex = Math.floor(Math.random() * this.cities.length);
    return this.cities[randomIndex];
  }
}
