export interface SystemMetric {
  cpu: number;
  memory: number;   // <- должно совпадать с тем, что приходит
  disk: number;
  timestamp: number;
}
