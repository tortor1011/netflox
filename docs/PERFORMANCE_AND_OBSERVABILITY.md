# Netflox Performance and Observability

## 1) Objective

TH: วางมาตรฐานความเร็วและการตรวจสอบระบบตั้งแต่เริ่มโปรเจกต์

EN: Define performance and observability standards from day one.

## 2) Performance Budgets

- LCP below 2.5 seconds
- INP below 200 milliseconds
- CLS below 0.1
- Initial JS budget controlled per route
- Image payload optimized per device

## 3) Frontend Performance Strategy

- Prefer server components where possible
- Lazy load heavy modules
- Optimize image delivery and sizes
- Defer non-critical scripts
- Keep row rendering incremental

## 4) API and Data Performance Strategy

- Cache hot endpoints (top 10, homepage rows)
- Use pagination for search and browse
- Add indexes for frequent filters
- Keep recommendation serving under latency target

## 5) Observability Baseline

Logs:
- Structured JSON logs
- Include request id and route
- Redact sensitive values

Metrics:
- Request rate, latency, error rate
- Recommendation latency and cache hit
- Player start success and buffering rate
- Memory and CPU per service

Tracing:
- Correlate frontend request to API operation
- Trace slow queries and external calls

## 6) Alert Policy

- Error rate above 1 percent for 5 minutes
- p95 API latency above threshold
- Memory sustained above critical threshold
- Player failure spikes

## 7) Runbook Starters

Incident: Search latency spike
1. Confirm metric and affected routes
2. Check DB query time and cache status
3. Roll back recent change if needed
4. Add temporary mitigation and follow-up fix

Incident: Recommendation timeout
1. Inspect dependency health
2. Fail over to fallback ranked list
3. Restore service and backfill logs

## 8) Verification Checklist

- Lighthouse baseline captured
- Dashboard with core metrics ready
- Alerts tested in staging
- Traces visible end-to-end
