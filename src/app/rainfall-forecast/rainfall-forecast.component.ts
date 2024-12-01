import { Component, OnInit } from '@angular/core';

interface RainfallData {
  time: string;
  displayTime: string;
  amount: number;
}

@Component({
  selector: 'app-rainfall-forecast',
  templateUrl: './rainfall-forecast.component.html',
  styleUrls: ['./rainfall-forecast.component.css']
})
export class RainfallForecastComponent implements OnInit {
  rainfallData: RainfallData[] = [];

  ngOnInit() {
    this.updateRainfallData();
    // 1분마다 데이터 업데이트
    setInterval(() => this.updateRainfallData(), 60000);
  }

  private updateRainfallData() {
    const now = new Date();
    this.rainfallData = [
      {
        time: '현재',
        displayTime: '현재',
        amount: this.getRandomRainfall()
      },
      {
        time: this.getTimeString(3),
        displayTime: '3시간 후',
        amount: this.getRandomRainfall()
      },
      {
        time: this.getTimeString(6),
        displayTime: '6시간 후',
        amount: this.getRandomRainfall()
      },
      {
        time: this.getTimeString(10),
        displayTime: '10시간 후',
        amount: this.getRandomRainfall()
      }
    ];
  }

  private getTimeString(hoursToAdd: number): string {
    const date = new Date();
    date.setHours(date.getHours() + hoursToAdd);
    return `${date.getHours()}시`;
  }

  private getRandomRainfall(): number {
    return Number((Math.random() * 30).toFixed(1));
  }
}
