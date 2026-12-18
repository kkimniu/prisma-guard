# prisma-guard

Claude Code가 DB를 변경하는 Prisma 명령을 실행하기 전에 차단하는 플러그인입니다.

## 요구 사항

- Claude Code
- Node.js (`node` 명령이 PATH에 있어야 합니다)

## 설치

```
claude plugin marketplace add kkimniu/prisma-guard
claude plugin install prisma-guard@prisma-guard
```

설치 후 Claude Code를 다시 시작하세요.

## 동작

| 명령 | 결과 |
|---|---|
| `prisma db push` | 차단 |
| `prisma migrate reset` | 차단 |
| `prisma migrate deploy` | 차단 |
| `prisma migrate dev` | 차단 |
| `prisma migrate dev --create-only` | 통과 |

## 제거

```
claude plugin uninstall prisma-guard@prisma-guard
claude plugin marketplace remove prisma-guard
```

## 한계

- 명령 문자열만 검사합니다. `npm run` 스크립트 안의 명령은 잡지 못합니다.
- 같은 줄에 `--create-only`가 있으면 다른 `migrate dev`도 통과합니다.
- 검색어나 커밋 메시지에 차단 대상 글자가 있어도 차단합니다.
- 실수 방지용이며 보안 경계가 아닙니다.
