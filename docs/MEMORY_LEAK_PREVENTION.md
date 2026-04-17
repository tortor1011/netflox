# Netflox Memory Leak Prevention

## 1) Objective

TH: ลด memory growth ผิดปกติทั้งฝั่ง frontend และ backend เพื่อให้ระบบเสถียรระยะยาว

EN: Prevent abnormal memory growth on frontend and backend for long-term stability.

## 2) Frontend Risk Patterns

- Unreleased event listeners
- Uncleared timers and intervals
- Detached DOM references
- Large list rendering without virtualization
- Media player instances not disposed on route change

## 3) Frontend Preventive Controls

React lifecycle controls:
- Always return cleanup in effects
- Clear timers in cleanup
- Unsubscribe listeners and observers
- Dispose media player object on unmount

Rendering controls:
- Virtualize large horizontal rows
- Limit preloaded images and previews
- Memoize expensive transforms

## 4) Backend Risk Patterns

- Unbounded in-memory caches
- Large query results loaded at once
- Persistent references to stale sessions
- Connection pools misconfigured
- Missing stream and socket cleanup

## 5) Backend Preventive Controls

- Use TTL and max size for cache
- Enforce pagination on list endpoints
- Stream large payloads when needed
- Configure DB pool limits
- Close idle sockets and stale handles

## 6) Monitoring and Alerting

Metrics to track:
- Process heap used
- RSS memory
- GC pause and frequency
- Open handles and active connections

Alerts:
- Warn at 80 percent memory budget
- Critical at 90 percent sustained for 5 minutes

## 7) Validation Procedure

- Run repeat navigation test for 15 to 30 minutes
- Capture heap snapshots before and after
- Confirm no monotonic leak trend
- Run load test on list and recommendation endpoints

## 8) Definition of Done

- No leak trend in repeated usage scenario
- Memory returns near baseline after idle period
- All cleanup paths tested and documented
