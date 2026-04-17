# Netflox Project Overview

## 1) Vision and Goal

TH: Netflox เป็นเว็บสตรีมมิงเชิงเดโมระดับ production-style เพื่อใช้พรีเซนต์อาจารย์ โดยโฟกัสที่สถาปัตยกรรม ระบบฟีเจอร์หลัก และคุณภาพงานเอกสาร

EN: Netflox is a production-style streaming demo website for academic presentation, focusing on architecture, core features, and documentation quality.

## 2) Legal and IP Boundary

TH: โปรเจกต์นี้เป็นงานการศึกษาและแรงบันดาลใจจากรูปแบบแพลตฟอร์มสตรีมมิงเท่านั้น ไม่ใช้โลโก้, ภาพยนตร์, วิดีโอ, หรือทรัพย์สินที่มีลิขสิทธิ์ของ Netflix โดยตรง

EN: This project is for education and is only inspired by streaming platform patterns. It does not use Netflix logos, titles, videos, or copyrighted assets directly.

## 3) Scope for Phase 1

### In Scope
- TH: หน้าแรกแบบ hero + horizontal rows แบบเลื่อนซ้ายขวา
- EN: Homepage with hero module and horizontal carousels
- TH: ระบบ category และ genre ครอบคลุมไทย จีน เกาหลี การ์ตูน สารคดี และหมวดนิยม
- EN: Category and genre system across Thai, Chinese, Korean, Anime, Documentary, and common genres
- TH: Search experience ที่ใช้งานจริงได้
- EN: Usable search experience
- TH: Continue Watching
- EN: Continue Watching
- TH: My List and Liked
- EN: My List and Liked
- TH: Top 10
- EN: Top 10
- TH: เอกสาร SEO, Recommendation, Security, Memory Leak, Performance, Observability
- EN: Documentation for SEO, Recommendation, Security, Memory Leak, Performance, and Observability

### Out of Scope (Phase 1)
- TH: ระบบ Login and Authentication
- EN: Login and authentication
- TH: ระบบชำระเงินและ subscription จริง
- EN: Real billing and subscription
- TH: DRM เชิงพาณิชย์เต็มรูปแบบ
- EN: Full commercial DRM

## 4) Baseline Tech Stack

- Framework: Next.js 16 (App Router, TypeScript)
- UI: Tailwind CSS 4
- Lint: ESLint 9
- Runtime: Node.js (for local and production deployment)
- Optional next phase:
  - Recommendation service (API layer)
  - Search indexing layer
  - Analytics and observability stack

## 5) High-Level Architecture

1. TH: Frontend แสดงหน้า Home, Search, Detail, Watch, My List
   EN: Frontend renders Home, Search, Detail, Watch, and My List pages.
2. TH: API layer รับคำขอค้นหา, ดึง recommendation, บันทึก progress และ likes
   EN: API layer handles search, recommendations, progress updates, and likes.
3. TH: Data layer เก็บ catalog, user preference, watch progress, ranking snapshots
   EN: Data layer stores catalog, user preference, watch progress, and ranking snapshots.

## 6) Core User Flow

1. TH: Discover content จากหน้า Home rows
   EN: Discover content from Home rows.
2. TH: ค้นหาและกรองด้วย query และหมวด
   EN: Search and filter by query and category.
3. TH: เข้า detail page เพื่อดูข้อมูลและเริ่มเล่น
   EN: Open detail page and start playback.
4. TH: ระบบบันทึกจุดค้างดูและสะท้อนกลับไป Continue Watching
   EN: The system stores playback progress and feeds Continue Watching.
5. TH: การกด Like และพฤติกรรมการดูถูกใช้เป็นสัญญาณ recommendation
   EN: Likes and watch behavior become recommendation signals.

## 7) Quality Targets

- TH: หน้าแรกโหลดเร็วและลื่นบนมือถือและเดสก์ท็อป
- EN: Fast and smooth homepage on mobile and desktop
- TH: โครงสร้าง SEO พร้อม index หน้าเนื้อหา
- EN: SEO-ready content pages for indexing
- TH: ลดความเสี่ยงข้อมูลรั่วไหลและ memory leak
- EN: Reduced risk of data leakage and memory leaks
- TH: มี observability เพียงพอสำหรับวิเคราะห์ปัญหา
- EN: Sufficient observability for diagnostics

## 8) Documentation Map

- FEATURE_MATRIX.md
- SEO_STRATEGY.md
- RECOMMENDATION_SYSTEM.md
- SECURITY_AND_DATA_PROTECTION.md
- MEMORY_LEAK_PREVENTION.md
- PERFORMANCE_AND_OBSERVABILITY.md
- RESEARCH_BACKLOG.md
- IMPLEMENTATION_ROADMAP.md
