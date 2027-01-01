---
name: gitflow
description: Sossbar Git Flow 워크플로우 실행 스킬. "이슈 만들어줘", "브랜치 만들어줘", "PR 만들어줘", "feature 시작해줘", "hotfix 시작해줘", "작업 시작해줘", "이슈 번호 {N}으로 브랜치 만들어줘", "커밋하고 PR 올려줘" 등 Git Flow 관련 작업 요청이면 반드시 이 스킬을 사용할 것. 이슈 생성 → 브랜치 생성 → PR 생성의 전체 워크플로우 또는 개별 단계도 처리한다.
---

# Git Flow 워크플로우 스킬

Sossbar의 이슈 → 브랜치 → PR 워크플로우를 실행한다.
모든 작업은 **이슈 → 브랜치 → PR 순서**를 따른다.

## 워크플로우 판단

사용자 요청에서 실행할 단계를 파악한다:

| 요청 유형                           | 실행 단계                          |
| ----------------------------------- | ---------------------------------- |
| "이슈 만들어줘"                     | Step 1만                           |
| "브랜치 만들어줘" (이슈번호 있음)   | Step 2만                           |
| "feature/hotfix 시작해줘"           | Step 1 → Step 2                    |
| "PR 만들어줘"                       | Step 3만                           |
| "작업 시작해줘" / "이슈부터 PR까지" | Step 1 → Step 2 → (구현 후) Step 3 |

---

## Step 1: 이슈 생성

### 템플릿 선택

| 템플릿     | 사용 시점                            |
| ---------- | ------------------------------------ |
| `task.yml` | 기능 추가, 개선, 리팩토링, 설정 변경 |
| `bug.yml`  | 잘못 동작하는 것 (긴급 수정 포함)    |

### 이슈 제목 형식

```
[type] 제목
```

type: `feat`, `fix`, `refactor`, `chore`, `design`, `docs`, `perf`

### 실행

```bash
# 템플릿 내용 확인 후 body 작성
cat .github/ISSUE_TEMPLATE/{템플릿}.yml

gh issue create \
  --title "[type] 제목" \
  --body "$(cat <<'EOF'
# 이슈 내용
EOF
)"
```

생성된 이슈 번호를 확인하고 Step 2에 사용한다.

---

## Step 2: 브랜치 생성

### 브랜치 네이밍 규칙

```
feature/{이슈번호}-{kebab-case-description}
hotfix/{이슈번호}-{kebab-case-description}
release/{버전번호}
```

예시:

- `feature/246-header-auth-area-refactor`
- `hotfix/250-login-session-fix`
- `release/1.2.0`

### 전제 조건 확인

```bash
# develop 최신화 (feature/release 시작 전)
git checkout develop && git pull origin develop

# main 최신화 (hotfix 시작 전)
git checkout main && git pull origin main
```

### 브랜치 생성

```bash
# feature
git flow feature start {이슈번호}-{설명}

# hotfix
git flow hotfix start {이슈번호}-{설명}

# release
git flow release start {버전번호}
```

### 원격 푸시

```bash
git flow feature publish {이슈번호}-{설명}
# 또는
git push -u origin feature/{이슈번호}-{설명}
```

---

## Step 3: PR 생성

### 전제 조건

- 변경사항이 커밋·푸시되어 있어야 한다
- 커밋 메시지는 Conventional Commits 형식 (72자 이내, 마침표 없음)

```bash
git add {관련 파일들}
git commit -m "type: 변경 내용 요약"
git push
```

### PR 제목 형식

Conventional Commit 형식: `type: 제목` (72자 이내)

### PR 생성

`.github/pull_request_template.md`를 읽고 형식대로 채운다. 실제로 확인하고 측정한 것만 적고, 해당 없는 섹션은 지운다.

```bash
gh pr create --base develop --title "type: 제목" --body-file {작성한 본문 파일}
```

hotfix PR은 `--base main`으로 변경한다.

---

## 에러 핸들링

| 상황                  | 처리                                    |
| --------------------- | --------------------------------------- |
| develop이 최신이 아님 | `git pull origin develop` 후 재시도     |
| 브랜치명 충돌         | 이슈번호 확인 후 올바른 이름으로 재생성 |
| gh 미인증             | `gh auth login` 안내                    |
| 커밋 없이 PR 시도     | 변경사항 커밋 먼저 안내                 |

---

## 레이어 규칙 (의존 방향)

```
auth(Layer 0) → profile, project(Layer 1) → review, mypage, notifications(Layer 2)
```

feature 브랜치 분기 기준: **항상 develop**. hotfix만 **main**에서 분기.
