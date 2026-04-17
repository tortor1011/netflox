# Netflox Implementation Roadmap

## 1) Delivery Principle

TH: เริ่มจากเอกสารที่ชัดเจน แล้วพัฒนาเป็น incremental slices ที่ทดสอบได้จริง

EN: Start from clear documentation, then build in incremental testable slices.

## 2) Phase Plan

### Phase A: Foundation Complete
- Next.js and Tailwind scaffold
- Documentation baseline ready
- Directory and coding conventions defined

### Phase B: Catalog and Browse
- Build home layout shell
- Build reusable row and card components
- Add category and genre browsing
- Integrate static seed data

### Phase C: Search and Detail
- Build search page with filters
- Build detail page for movie and series
- Add related content blocks

### Phase D: Playback and Progress
- Build watch page and player controls
- Implement continue watching persistence
- Add top 10 module and ranking snapshot

### Phase E: Personalization Lite
- Implement liked and my list
- Add recommendation API contract and simple ranker
- Add fallback logic and caching

### Phase F: Hardening
- Apply security and leak prevention checklist
- Add observability dashboards and alerts
- Run performance profiling and fix hot spots

## 3) Done Criteria for Class Demo

- Home, search, detail, and watch flows work end-to-end
- Category and genre rows visible and navigable
- Continue watching and my list functional
- Top 10 rendered from ranking data
- Documentation and architecture explanation presentation-ready

## 4) First Coding Sprint Next

1. Create layout and UI primitives
2. Build content card and horizontal row
3. Render homepage sections using local mock catalog
4. Add navigation to detail and search
