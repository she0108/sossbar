# ject

Next.js 16 + TypeScript + pnpm 기반의 웹 프로젝트입니다.  
코드 품질은 **ESLint/Prettier + Husky + GitHub Actions + Git Flow**로 관리합니다.

## 전체 흐름 (Big Picture)

```text
로컬 개발
  ├─ ESLint + Prettier (저장/수동 실행)
  ├─ Husky pre-commit (lint-staged)
  ├─ Husky commit-msg (commitlint)
  └─ Git Flow 브랜치 (feature / release / hotfix)
        └─ GitHub PR  →  GitHub Actions CI (lint + build)  →  main 태그 → 배포
```

자세한 규칙은 다음 문서를 참고해주세요.

- 코드 스타일 & 설계: `docs/coding-convention.md`
- ESLint 규칙 상세: `docs/eslint-convention.md`
- 커밋 메시지 규칙: `docs/commit-convention.md`
- 브랜치 전략 & PR 플로우: `docs/workflow-and-gitflow.md`

## 개발 서버 실행

```bash
pnpm install
pnpm dev
```

브라우저에서 `http://localhost:3000`을 열어 결과를 확인할 수 있습니다.

## 환경 변수

```bash
cp .env.example .env.local
```

각 변수의 설명은 `.env.example`에 있습니다. 배포 환경에서는 `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_KAKAO_CLIENT_ID`, `NEXT_PUBLIC_KAKAO_REDIRECT_URI`를 반드시 등록해야 합니다. 빠뜨리면 로컬 주소로 요청합니다.

카카오 Redirect URI는 백엔드·카카오 콘솔과 **문자 그대로** 일치해야 합니다. `/api/v1/login/kakao` 로 들어오면 `next.config`가 `/login/kakao` 콜백으로 연결합니다.
