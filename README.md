# GitHub Starred Repo Analytics

GitHub 사용자의 starred repositories를 가져와 언어, 토픽, starred timeline, 라이선스, archived/fork 상태를 분석하는 Next.js 대시보드입니다.

## Features

- GitHub username 기반 공개 starred repo 분석
- optional GitHub token으로 rate limit 완화
- 언어별 repo 수와 total stars 차트
- 토픽별 빈도 차트와 클릭 필터링
- starred timeline 차트
- repo 검색, 언어/토픽 필터, archived/fork 토글, 정렬
- 서버 메모리 캐시로 반복 요청 비용 절감
- GitHub API 에러와 rate limit 안내

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Recharts
- Zod
- Vitest

## Getting Started

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 열고 GitHub username을 입력하세요.

## Optional GitHub Token

토큰 없이도 공개 starred repositories는 분석할 수 있습니다. 다만 GitHub API rate limit이 낮으므로 많은 repo를 분석하거나 반복 실행할 때는 token 입력을 권장합니다.

- fine-grained token 또는 classic token 모두 가능
- 공개 starred repo 조회만 목적이면 추가 repo write 권한은 필요 없습니다
- 앱은 token을 localStorage에 저장하지 않고 요청 header로만 사용합니다
- 서버 캐시 키에도 token 원문을 저장하지 않고 hash prefix만 사용합니다

`.env.example`은 서버 환경변수 참고용입니다. 현재 UI에서는 token을 직접 입력할 수 있습니다.

## API

### `GET /api/starred?username=<github-id>`

Optional header:

```http
Authorization: Bearer <github-token>
```

Response shape:

```json
{
  "repos": [],
  "summary": {
    "totalRepos": 0,
    "totalStars": 0,
    "languageCount": 0,
    "topicCount": 0,
    "archivedCount": 0,
    "forkCount": 0,
    "topLanguage": null,
    "topTopic": null
  },
  "analytics": {
    "languages": [],
    "topics": [],
    "timeline": [],
    "licenses": [],
    "states": []
  },
  "cached": false
}
```

## Development Commands

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Project Structure

```text
app/
  api/starred/route.ts      # GitHub fetch + analytics API
  page.tsx                  # Dashboard page
components/dashboard/       # Charts, filters, summary cards, repo table
lib/github/                 # GitHub API client and normalization
lib/analytics/              # Pure aggregation/filtering functions
lib/cache/                  # In-memory TTL cache
tests/                      # Vitest tests for core logic
```

## Notes and Limitations

- 기본 수집 범위는 최대 10 pages, 즉 최대 1,000 repositories입니다.
- `starred_at`은 GitHub의 starred media type을 사용해야 받을 수 있습니다.
- 서버리스 배포 환경에서는 memory cache가 인스턴스별로 동작합니다.
- private starred context가 필요한 경우 token 권한과 GitHub API 접근 정책을 확인하세요.

## License

MIT
