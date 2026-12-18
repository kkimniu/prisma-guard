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

Claude Code 입력창에서는 다음과 같이 한 줄씩 실행해도 됩니다.

```
/plugin marketplace add kkimniu/prisma-guard
/plugin install prisma-guard@prisma-guard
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

## 사용 예시

설치하면 따로 실행할 것은 없습니다. Claude Code에게 평소처럼 요청하면 됩니다.

### 차단되는 경우

요청:

```
스키마 바꾼 거 DB에 바로 반영해줘
```

Claude가 `npx prisma db push`를 실행하려고 하면 다음 메시지와 함께 차단됩니다.

```
차단: DB를 변경하는 Prisma 명령입니다. 마이그레이션은 --create-only로 생성만 하고, 반영은 사용자에게 맡기세요.
```

### 통과하는 경우

요청:

```
User 모델에 nickname 필드를 추가하고 마이그레이션 파일만 만들어줘
```

`npx prisma migrate dev --create-only`는 그대로 실행됩니다. 생성된 SQL을 확인한 뒤 터미널에서 직접 반영하세요.

### 설치 확인

Claude Code에게 다음을 요청합니다. 글자만 출력하는 명령이라 DB에는 영향이 없습니다.

```
echo prisma db push 를 실행해줘
```

차단 메시지가 나오면 정상입니다.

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
