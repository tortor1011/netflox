# Netflox Feature Matrix

## 1) Product Direction

TH: โฟกัสฟีเจอร์หลักแบบแพลตฟอร์มสตรีมมิงสมัยใหม่ที่ผู้ใช้คุ้นเคย โดยยังไม่ทำ login ในเฟสแรก

EN: Focus on core modern streaming platform features. Login is intentionally excluded in phase 1.

## 2) MVP Features for Class Demo

| Module | TH | EN | Phase |
|---|---|---|---|
| Hero Banner | แสดงคอนเทนต์เด่นพร้อมปุ่มเล่นและข้อมูลสั้น | Featured title with play and quick info CTA | MVP |
| Horizontal Rows | แถวหนังเลื่อนซ้ายขวาแบบ carousel | Side-scrolling carousel rows | MVP |
| Category Rows | แถวตามหมวดประเทศและประเภท | Regional and type-based rows | MVP |
| Genre Rows | แถวตามแนวหนัง เช่น romance, comedy, action | Genre rows for romance, comedy, action, etc. | MVP |
| Search | ค้นหาด้วย query พร้อมตัวกรองพื้นฐาน | Query search with basic filtering | MVP |
| Continue Watching | แสดงรายการที่ดูค้างและ resume ต่อได้ | Resume from last watched position | MVP |
| My List and Liked | บันทึกรายการที่ชอบหรืออยากดู | Save liked and watch-later content | MVP |
| Top 10 | แสดงอันดับยอดนิยม | Display top trending content | MVP |
| Content Detail | รายละเอียดหนัง ซีรีส์ ตอน และข้อมูลประกอบ | Content detail with metadata and episode list | MVP |
| Basic Playback | play, pause, seek, fullscreen, subtitle toggle | Basic controls and subtitle toggle | MVP |

## 3) Category and Taxonomy

### Content Type
- Movies
- Series
- Anime
- Documentary

### Regional Buckets
- Thai Movies
- Chinese Movies
- Korean Movies
- Thai Series
- Chinese Series
- Korean Series
- Anime
- Documentary
- International Picks

### Genre Buckets
- Romance
- Comedy
- Action
- Sci-Fi
- Horror
- Thriller
- Drama
- Family
- Mystery
- Historical

## 4) Homepage Row Blueprint

1. Top 10 in Thailand
2. Continue Watching
3. Because You Watched
4. New Releases
5. Thai Movies
6. Chinese Movies
7. Korean Movies
8. Thai Series
9. Chinese Series
10. Korean Series
11. Anime Picks
12. Documentary Spotlight
13. Romance Hits
14. Comedy Tonight
15. Action and Sci-Fi

## 5) Search Design Requirements

- TH: รองรับการค้นหาชื่อเรื่องแบบพิมพ์บางส่วน
- EN: Support partial title query search
- TH: จัดอันดับผลลัพธ์ด้วยความตรงคำและ popularity
- EN: Rank by text relevance and popularity
- TH: filter ตามประเภท, ประเทศ, genre
- EN: Filter by type, region, and genre
- TH: รองรับ no-result state พร้อมคำแนะนำ
- EN: Provide no-result fallback with suggestions

## 6) Continue Watching Requirements

- Save playback position by content id and episode id
- Save progress percent
- Resume button on Home and Detail page
- Auto-remove from row after completion threshold

## 7) Top 10 Requirements

- Ranking snapshot by time window (daily or weekly)
- Show numeric badge 1 to 10 on cards
- Can filter by global and by category

## 8) Phase 2 Candidates

- Personalized ranking by user profile
- More Like This using similarity scoring
- Smart previews on card hover
- Advanced search (cast, tags, release year range)
- Quality adaptation and richer player analytics
