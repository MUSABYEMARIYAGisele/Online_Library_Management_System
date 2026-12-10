
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import client from 'prom-client';

const app = express();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.join(__dirname, 'dist');

// Create Prometheus metrics registry
const register = new client.Registry();

// Collect default Node.js metrics, including memory usage
client.collectDefaultMetrics({ register });

// Total HTTP requests
const totalRequests = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  registers: [register]
});

// Successful HTTP requests
const successfulRequests = new client.Counter({
  name: 'http_requests_successful_total',
  help: 'Total number of successful HTTP requests',
  registers: [register]
});

// Failed HTTP requests
const failedRequests = new client.Counter({
  name: 'http_requests_failed_total',
  help: 'Total number of failed HTTP requests',
  registers: [register]
});

// HTTP response time
const responseTime = new client.Histogram({
  name: 'http_response_time_seconds',
  help: 'HTTP response time in seconds',
  registers: [register],
  buckets: [0.1, 0.3, 0.5, 1, 2, 5]
});

// Middleware to monitor HTTP requests
app.use((req, res, next) => {
  // Do not count Prometheus scraping requests
  if (req.path === '/metrics') {
    return next();
  }

  const end = responseTime.startTimer();

  totalRequests.inc();

  res.on('finish', () => {
    end();

    if (res.statusCode >= 200 && res.statusCode < 400) {
      successfulRequests.inc();
    } else {
      failedRequests.inc();
    }
  });

  next();
});

// Prometheus metrics endpoint
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

// Serve the built React application
app.use(express.static(distPath));

app.get('*', (_req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// Start server
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`OpenShelf is running at http://localhost:${PORT}`);
});
