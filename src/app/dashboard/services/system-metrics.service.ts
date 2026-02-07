import { Injectable } from '@angular/core';
import { Observable, interval } from 'rxjs';
import { map, scan, startWith } from 'rxjs/operators';
import { SystemMetric } from '../models/system-metric.model';

@Injectable({
  providedIn: 'root',
})
export class SystemMetricsService {

  getMetrics(): Observable<SystemMetric> {
    // Начальные значения метрик
    const initial: SystemMetric = {
      cpu: 30,
      memory: 40,
      disk: 50,
      timestamp: Date.now(),
    };

    return interval(1000).pipe(
      startWith(0),
      scan((prev) => {
        // Немного изменяем CPU, RAM, Disk (+/- 5%)
        const next = {
          cpu: this.clamp(prev.cpu + this.randomDelta(), 0, 100),
          memory: this.clamp(prev.memory + this.randomDelta(), 0, 100),
          disk: this.clamp(prev.disk + this.randomDelta(), 0, 100),
          timestamp: Date.now(),
        };
        return next;
      }, initial),
      map(metric => metric)
    );
  }

  // Случайное изменение от -5 до +5
  private randomDelta(): number {
    return Math.floor(Math.random() * 11) - 5;
  }

  // Ограничиваем значение от min до max
  private clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }
}
