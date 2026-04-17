# Netflox Recommendation System

## 1) Objective

TH: ออกแบบระบบแนะนำคอนเทนต์ให้พฤติกรรมใกล้เคียงแพลตฟอร์มสตรีมมิงชั้นนำ โดยยังคงความเรียบง่ายพอสำหรับเดโม

EN: Design a recommendation system with behavior similar to top streaming platforms while remaining practical for a class demo.

## 2) Signals (Input Features)

User behavior signals:
- Watch duration and completion rate
- Rewatch frequency
- Likes and My List additions
- Skip events and early exits
- Search queries and click-through

Content metadata signals:
- Type (movie, series, anime, documentary)
- Region (Thai, Chinese, Korean, international)
- Genre tags
- Release year and freshness
- Popularity trend

Context signals:
- Time of day
- Device type
- Session recency

## 3) Hybrid Strategy

Final recommendation score combines:
- Collaborative score
- Content similarity score
- Trending score
- Freshness score

Example weighted formula:

Score = 0.40 x Collaborative + 0.35 x ContentSimilarity + 0.15 x Trending + 0.10 x Freshness

Weights can be tuned per experiment.

## 4) System Flow

1. Candidate generation
- Pull candidates from similar users
- Pull candidates from similar content vectors
- Pull top trending candidates

2. Candidate filtering
- Remove watched-complete items
- Remove blocked or unavailable items
- Apply region and maturity constraints

3. Ranking
- Compute final score by weighted blend
- Add diversity re-ranking to avoid same-genre saturation

4. Serving
- Return ranked rows for Home modules:
  - Because You Watched
  - Trending for You
  - New and Relevant

5. Feedback loop
- Collect impressions, clicks, watch-through, completion
- Update feature aggregates

## 5) Cold Start Strategy

New user:
- Start with top regional titles + mixed genres
- Ask lightweight preference hints in future phase

New content:
- Use metadata similarity
- Temporarily boost freshness for exposure window

## 6) Quality Metrics

Online metrics:
- Recommendation CTR
- Watch-through rate
- Completion rate
- Average session length

Offline metrics:
- Precision at K
- Recall at K
- NDCG at K
- Diversity coverage

Service targets:
- Recommendation API p95 latency under 500 ms
- Cache hit rate over 80 percent

## 7) Risk Controls

- Popularity bias control through diversity re-ranking
- Freshness quota to avoid stale-only feed
- Guardrail to avoid repetitive same-title loops
- Manual editorial override for emergency curation

## 8) Phase 2 Improvements

- Real-time session-based re-ranking
- Embedding-based retrieval
- A/B test framework and bandit allocation
- Explainable recommendation hints on UI
