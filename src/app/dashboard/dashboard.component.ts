import { Component, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SystemMetricsService } from './services/system-metrics.service';
import { SystemMetric } from './models/system-metric.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  metrics = signal<SystemMetric[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private metricsService: SystemMetricsService) {
    effect(() => {
      this.loading.set(true);
      this.metricsService.getMetrics().subscribe({
        next: (metric) => {
          this.metrics.update(current => [...current, metric]);
          this.loading.set(false);
        },
        error: (err) => {
          this.error.set(err.message);
          this.loading.set(false);
        }
      });
    });
  }
}
