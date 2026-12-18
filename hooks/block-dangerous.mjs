// Claude Code PreToolUse 훅: DB를 바꾸는 Prisma 명령을 차단한다.
let input = "";
for await (const chunk of process.stdin) input += chunk;
const command = JSON.parse(input).tool_input?.command ?? "";

const blocked =
  /prisma\s+(db\s+push|migrate\s+(reset|deploy))/.test(command) ||
  (/prisma\s+migrate\s+dev/.test(command) && !command.includes("--create-only"));

if (blocked) {
  console.error("차단: DB를 변경하는 Prisma 명령입니다. 마이그레이션은 --create-only로 생성만 하고, 반영은 사용자에게 맡기세요.");
  process.exit(2); // 2 = 도구 호출 차단, stderr는 Claude에게 전달
}
