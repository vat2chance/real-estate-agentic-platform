# 📊 NestLink Performance Monitoring Guide

## 🎯 **Performance Overview**

This guide covers comprehensive performance monitoring for NestLink, including Core Web Vitals, PWA metrics, and mobile performance optimization.

## 📈 **Key Performance Indicators (KPIs)**

### **Core Web Vitals (Google's Primary Metrics)**
| Metric | Target | Description | Impact |
|--------|--------|-------------|---------|
| **LCP** | < 2.5s | Largest Contentful Paint | User experience |
| **FID** | < 100ms | First Input Delay | Interactivity |
| **CLS** | < 0.1 | Cumulative Layout Shift | Visual stability |

### **PWA-Specific Metrics**
| Metric | Target | Description | Impact |
|--------|--------|-------------|---------|
| **TTI** | < 3.8s | Time to Interactive | App readiness |
| **FCP** | < 1.5s | First Contentful Paint | Perceived speed |
| **SW Registration** | < 1s | Service Worker Setup | Offline capability |
| **Offline Load** | < 2s | Cached Content Load | Offline UX |

### **Mobile Performance Metrics**
| Metric | Target | Description | Impact |
|--------|--------|-------------|---------|
| **Touch Response** | < 100ms | Touch to Response | Mobile UX |
| **Swipe Recognition** | Smooth | Gesture Recognition | Mobile UX |
| **Form Input** | < 50ms | Input Field Response | User interaction |
| **Navigation** | < 300ms | Page Transition | App feel |

## 🔧 **Performance Monitoring Tools**

### **1. Google Lighthouse**
```bash
# Install Lighthouse globally
npm install -g lighthouse

# Run PWA audit
lighthouse https://yourdomain.com --view --output=html --output-path=./lighthouse-report.html

# Run with specific settings
lighthouse https://yourdomain.com \
  --only-categories=pwa,performance \
  --view \
  --output=html \
  --output-path=./pwa-audit.html
```

### **2. WebPageTest**
- **URL**: [WebPageTest.org](https://www.webpagetest.org/)
- **Features**:
  - Real device testing
  - Multiple network conditions
  - Video capture of page load
  - Detailed waterfall charts
  - Performance comparison

### **3. Chrome DevTools Performance Tab**
```bash
# Steps to use:
1. Open Chrome DevTools (F12)
2. Go to "Performance" tab
3. Click "Record" button
4. Interact with your app
5. Stop recording and analyze
6. Look for:
   - Long tasks (>50ms)
   - Layout thrashing
   - Memory leaks
   - Network bottlenecks
```

### **4. Real User Monitoring (RUM)**
```javascript
// Add to your app for real user data
// web-vitals.js
import {getCLS, getFID, getFCP, getLCP, getTTFB} from 'web-vitals';

function sendToAnalytics(metric) {
  // Send to your analytics service
  console.log(metric);
}

getCLS(sendToAnalytics);
getFID(sendToAnalytics);
getFCP(sendToAnalytics);
getLCP(sendToAnalytics);
getTTFB(sendToAnalytics);
```

## 📊 **Performance Dashboard Setup**

### **Grafana Dashboard Configuration**
```json
{
  "dashboard": {
    "title": "NestLink Performance Metrics",
    "panels": [
      {
        "title": "Core Web Vitals",
        "type": "stat",
        "targets": [
          {
            "expr": "lcp_seconds",
            "legendFormat": "LCP: {{value}}s"
          },
          {
            "expr": "fid_seconds",
            "legendFormat": "FID: {{value}}s"
          },
          {
            "expr": "cls_score",
            "legendFormat": "CLS: {{value}}"
          }
        ]
      },
      {
        "title": "PWA Performance",
        "type": "graph",
        "targets": [
          {
            "expr": "pwa_install_time_seconds",
            "legendFormat": "PWA Install Time"
          },
          {
            "expr": "service_worker_registration_time_seconds",
            "legendFormat": "SW Registration"
          }
        ]
      }
    ]
  }
}
```

### **Prometheus Metrics Collection**
```yaml
# prometheus.yml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'nestlink-web'
    static_configs:
      - targets: ['localhost:3000']
    metrics_path: '/metrics'
    scrape_interval: 5s

  - job_name: 'nestlink-api'
    static_configs:
      - targets: ['localhost:8000']
    metrics_path: '/metrics'
    scrape_interval: 5s
```

## 🚀 **Performance Optimization Strategies**

### **1. Bundle Optimization**
```javascript
// next.config.mjs
const nextConfig = {
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['@heroicons/react', '@headlessui/react'],
  },
  
  // Bundle analyzer
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
  
  // Image optimization
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};
```

### **2. Service Worker Optimization**
```javascript
// public/sw.js
const CACHE_NAME = 'nestlink-v1.0.0';
const STATIC_CACHE = 'nestlink-static-v1.0.0';
const DYNAMIC_CACHE = 'nestlink-dynamic-v1.0.0';

// Cache static assets
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/_next/static/css/',
  '/_next/static/js/',
  '/images/',
];

// Cache API responses
const API_CACHE = [
  '/api/properties',
  '/api/agents',
  '/api/search',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(cache => cache.addAll(STATIC_ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  
  // Cache API responses
  if (request.url.includes('/api/')) {
    event.respondWith(
      fetch(request)
        .then(response => {
          const clonedResponse = response.clone();
          caches.open(DYNAMIC_CACHE)
            .then(cache => cache.put(request, clonedResponse));
          return response;
        })
        .catch(() => {
          return caches.match(request);
        })
    );
  }
  
  // Serve static assets from cache
  if (STATIC_ASSETS.some(path => request.url.includes(path))) {
    event.respondWith(
      caches.match(request)
        .then(response => response || fetch(request))
    );
  }
});
```

### **3. Database Query Optimization**
```python
# server/main.py
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import ASCENDING, DESCENDING

# Create indexes for better performance
async def create_indexes():
    db = get_database()
    if db is not None:
        # Properties collection indexes
        await db.properties.create_index([("price", ASCENDING)])
        await db.properties.create_index([("location", ASCENDING)])
        await db.properties.create_index([("bedrooms", ASCENDING)])
        await db.properties.create_index([("bathrooms", ASCENDING)])
        
        # Agents collection indexes
        await db.agents.create_index([("specialization", ASCENDING)])
        await db.agents.create_index([("rating", DESCENDING)])
        
        # Search optimization
        await db.properties.create_index([
            ("location", "text"),
            ("description", "text"),
            ("features", "text")
        ])

# Optimize search queries
async def search_properties(query: str, limit: int = 10):
    db = get_database()
    if db is not None:
        try:
            # Use text search with score
            pipeline = [
                {
                    "$search": {
                        "text": {
                            "query": query,
                            "path": ["location", "description", "features"]
                        }
                    }
                },
                {"$limit": limit},
                {"$sort": {"score": {"$meta": "textScore"}}}
            ]
            
            cursor = db.properties.aggregate(pipeline)
            properties = await cursor.to_list(length=limit)
            return properties
        except Exception as e:
            print(f"Search error: {e}")
            return []
```

## 📱 **Mobile Performance Optimization**

### **1. Touch Optimization**
```css
/* globals.css */
/* Optimize touch interactions */
* {
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}

/* Ensure touch targets are large enough */
button, a, input, select, textarea {
  min-height: 44px;
  min-width: 44px;
}

/* Smooth scrolling on mobile */
html {
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
}

/* Optimize animations for mobile */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### **2. Mobile-First CSS**
```css
/* Responsive design with mobile-first approach */
.container {
  padding: 1rem;
  max-width: 100%;
}

@media (min-width: 640px) {
  .container {
    padding: 1.5rem;
    max-width: 640px;
  }
}

@media (min-width: 768px) {
  .container {
    padding: 2rem;
    max-width: 768px;
  }
}

@media (min-width: 1024px) {
  .container {
    padding: 2.5rem;
    max-width: 1024px;
  }
}
```

## 🔍 **Performance Monitoring Scripts**

### **Automated Performance Testing**
```bash
#!/bin/bash
# performance-test.sh

echo "🚀 Running NestLink Performance Tests..."

# Set variables
URL="https://yourdomain.com"
OUTPUT_DIR="performance-reports"
DATE=$(date +%Y%m%d_%H%M%S)

# Create output directory
mkdir -p "$OUTPUT_DIR"

echo "📊 Running Lighthouse audit..."
lighthouse "$URL" \
  --only-categories=pwa,performance \
  --output=html \
  --output-path="$OUTPUT_DIR/lighthouse-$DATE.html" \
  --chrome-flags="--headless --no-sandbox --disable-gpu"

echo "🌐 Running WebPageTest..."
# Note: WebPageTest requires API key and is async
# This is a placeholder for the actual implementation

echo "📱 Testing mobile performance..."
# Test on different viewport sizes
for size in "375x667" "390x844" "768x1024"; do
  echo "Testing viewport: $size"
  lighthouse "$URL" \
    --only-categories=performance \
    --output=json \
    --output-path="$OUTPUT_DIR/mobile-$size-$DATE.json" \
    --chrome-flags="--headless --no-sandbox --disable-gpu" \
    --viewport="$size"
done

echo "✅ Performance tests completed!"
echo "📁 Reports saved in: $OUTPUT_DIR/"
```

### **Performance Alerting**
```javascript
// performance-alerts.js
class PerformanceMonitor {
  constructor() {
    this.thresholds = {
      lcp: 2500, // 2.5 seconds
      fid: 100,  // 100 milliseconds
      cls: 0.1,  // 0.1 score
      tti: 3800  // 3.8 seconds
    };
    
    this.init();
  }
  
  init() {
    // Monitor Core Web Vitals
    this.monitorWebVitals();
    
    // Monitor PWA metrics
    this.monitorPWAMetrics();
    
    // Monitor custom metrics
    this.monitorCustomMetrics();
  }
  
  monitorWebVitals() {
    import('web-vitals').then(({getCLS, getFID, getFCP, getLCP, getTTFB}) => {
      getCLS(this.handleMetric.bind(this, 'cls'));
      getFID(this.handleMetric.bind(this, 'fid'));
      getFCP(this.handleMetric.bind(this, 'fcp'));
      getLCP(this.handleMetric.bind(this, 'lcp'));
      getTTFB(this.handleMetric.bind(this, 'ttfb'));
    });
  }
  
  handleMetric(name, metric) {
    const threshold = this.thresholds[name];
    if (threshold && metric.value > threshold) {
      this.sendAlert(name, metric.value, threshold);
    }
    
    // Send to analytics
    this.sendToAnalytics(name, metric);
  }
  
  sendAlert(metricName, value, threshold) {
    console.warn(`🚨 Performance Alert: ${metricName} = ${value} (threshold: ${threshold})`);
    
    // Send to your alerting system
    // fetch('/api/alerts', {
    //   method: 'POST',
    //   body: JSON.stringify({
    //     metric: metricName,
    //     value: value,
    //     threshold: threshold,
    //     timestamp: new Date().toISOString()
    //   })
    // });
  }
  
  sendToAnalytics(metricName, metric) {
    // Send to your analytics service
    console.log(`📊 ${metricName}:`, metric);
  }
}

// Initialize performance monitoring
new PerformanceMonitor();
```

## 📊 **Performance Reporting**

### **Weekly Performance Report Template**
```markdown
# 📊 NestLink Performance Report - Week of [Date]

## 🎯 **Executive Summary**
- **Overall Performance Grade**: [A/B/C/D/F]
- **PWA Score**: [Lighthouse Score]
- **Mobile Performance**: [Pass/Fail]
- **Key Issues**: [List of critical issues]

## 📈 **Core Web Vitals**
| Metric | Current | Target | Status | Trend |
|--------|---------|--------|---------|-------|
| LCP | [Value]s | <2.5s | [Pass/Fail] | [↗/↘/→] |
| FID | [Value]ms | <100ms | [Pass/Fail] | [↗/↘/→] |
| CLS | [Value] | <0.1 | [Pass/Fail] | [↗/↘/→] |

## 📱 **Mobile Performance**
| Device | Load Time | TTI | Status |
|--------|-----------|-----|---------|
| iPhone SE | [Value]s | [Value]s | [Pass/Fail] |
| iPhone 12 Pro | [Value]s | [Value]s | [Pass/Fail] |
| iPad | [Value]s | [Value]s | [Pass/Fail] |

## 🚨 **Issues & Recommendations**
### Critical Issues
- [Issue 1]
- [Issue 2]

### Recommendations
- [Recommendation 1]
- [Recommendation 2]

## 📅 **Next Week's Goals**
- [ ] [Goal 1]
- [ ] [Goal 2]
- [ ] [Goal 3]
```

## 🔄 **Continuous Performance Monitoring**

### **CI/CD Pipeline Integration**
```yaml
# .github/workflows/performance.yml
name: Performance Monitoring

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  performance:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build application
        run: npm run build
        
      - name: Run Lighthouse CI
        uses: treosh/lighthouse-ci-action@v9
        with:
          urls: |
            http://localhost:3000
          uploadArtifacts: true
          temporaryPublicStorage: true
          
      - name: Performance Report
        if: always()
        run: |
          echo "📊 Performance test completed"
          echo "Check the artifacts for detailed reports"
```

---

## 🎯 **Quick Start Performance Monitoring**

1. **Set up monitoring tools** (Lighthouse, WebPageTest)
2. **Implement RUM** for real user data
3. **Create performance dashboard** (Grafana)
4. **Set up automated testing** in CI/CD
5. **Establish performance budgets** and alerts
6. **Regular performance reviews** and optimization

---

**🚀 Ready to monitor!** Follow this comprehensive guide to ensure NestLink maintains optimal performance across all devices and networks.
