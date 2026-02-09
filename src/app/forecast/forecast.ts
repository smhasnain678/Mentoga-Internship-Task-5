import { Component, Input } from '@angular/core';
import { DatePipe, NgIf, NgFor, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-forecast',
  imports: [DatePipe, NgIf, NgFor, DecimalPipe],
  templateUrl: './forecast.html',
  styleUrl: './forecast.scss',
})
export class ForecastComponent {
  @Input() weatherData: any = null;
  @Input() forecastData: any[] = [];
  @Input() cityName: string = '';
  @Input() loading: boolean = false;
  @Input() error: string = '';

  currentDate: Date = new Date();

  constructor() {}
}
