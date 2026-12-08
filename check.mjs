import fs from "fs";
import vm from "vm";
import { fileURLToPath } from "url";
import path from "path";

const dir = path.dirname(fileURLToPath(import.meta.url));
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, "data.js"), "utf8"), ctx);
const P = ctx.window.PROBLEMS;
let NOTES = null;
try { vm.runInContext(fs.readFileSync(path.join(dir, "notes.js"), "utf8"), ctx); NOTES = ctx.window.NOTES; } catch (e) {}

const norm = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "").replace(/\s+/g, "");
const TOPICS = ["DFS", "백트래킹", "BFS", "그리디", "그래프 표현(BFS)", "유니온 파인드", "위상 정렬", "최소 신장 트리", "최소 공통 조상"];
let fail = 0;
const err = (id, m) => { console.log(`  [FAIL] ${id}: ${m}`); fail++; };

if (!Array.isArray(P)) { console.log("window.PROBLEMS 없음"); process.exit(1); }
if (!NOTES) err("-", "notes.js 없음");
if (P.length !== 11) err("-", `문항 수 ${P.length} != 11`);

for (const p of P) {
  const before = fail;
  for (const k of ["id", "week", "topic", "no", "title", "className", "source", "summary", "pseudo", "code"])
    if (p[k] === undefined || p[k] === null || p[k] === "") err(p.id, `필드 ${k} 없음`);
  if (!TOPICS.includes(p.topic)) err(p.id, `topic 이상: ${p.topic}`);
  if (![11, 12, 13, 14].includes(p.week)) err(p.id, `week 이상`);
  if (!["prof", "slide"].includes(p.source)) err(p.id, `source 이상`);
  const s = p.summary || {};
  for (const k of ["problem", "io", "analysis", "handSolve", "complexity", "pitfalls"])
    if (!s[k] || (Array.isArray(s[k]) && !s[k].length)) err(p.id, `summary.${k} 없음`);
  if (!Array.isArray(p.pseudo) || p.pseudo.some((l) => typeof l.indent !== "number" || typeof l.text !== "string" || !l.text))
    err(p.id, "pseudo 형식 오류");

  if (!Array.isArray(p.tests) || p.tests.length < 2) err(p.id, "tests 2개 이상 필요");
  else for (const t of p.tests) {
    if (typeof t.in !== "string" || !t.in || !t.in.endsWith("\n")) err(p.id, "tests.in은 \\n으로 끝나는 비어있지 않은 문자열");
    if (t.out !== undefined && typeof t.out !== "string") err(p.id, "tests.out은 문자열");
  }

  const ids = new Set();
  let full = "", nChecks = 0, nBlank = 0;
  for (const seg of p.code) {
    if (seg.type === "code") { full += seg.text; continue; }
    if (seg.type !== "blank") { err(p.id, `type 이상 ${seg.type}`); continue; }
    nBlank++;
    for (const k of ["id", "indent", "label", "answer", "checks"])
      if (seg[k] === undefined || seg[k] === "") err(p.id, `blank ${seg.id} 필드 ${k} 없음`);
    if (ids.has(seg.id)) err(p.id, `blank id 중복 ${seg.id}`);
    ids.add(seg.id);
    full += seg.answer;
    const ans = norm(seg.answer), emp = norm("");
    let emptyFail = false;
    for (const ck of seg.checks) {
      nChecks++;
      if (!ck.hint) err(p.id, `${seg.id} hint 없음`);
      let re;
      try { re = new RegExp(ck.re); } catch (e) { err(p.id, `${seg.id} 정규식 오류 ${ck.re}`); continue; }
      if (!re.test(ans)) err(p.id, `${seg.id} 모범답안이 check 실패: ${ck.re}`);
      if (!re.test(emp)) emptyFail = true;
    }
    if (!emptyFail) err(p.id, `${seg.id} 빈 문자열이 모든 check 통과`);
  }
  if (!Array.isArray(p.blocks) || !p.blocks.length) err(p.id, "blocks 없음");
  else {
    let next = 0;
    for (const b of p.blocks) {
      if (b.from !== next || !(b.to >= b.from)) err(p.id, `blocks 연속/순서 오류 from=${b.from} to=${b.to} (기대 from=${next})`);
      next = b.to + 1;
      if (typeof b.code !== "string" || !b.code.trim()) err(p.id, `blocks code 비어 있음 (${b.from}-${b.to})`);
      else if (!full.includes(b.code)) err(p.id, `blocks code가 모범 코드의 부분 문자열이 아님 (${b.from}-${b.to})`);
    }
    if (next !== p.pseudo.length) err(p.id, `blocks가 pseudo를 다 덮지 못함 (${next}/${p.pseudo.length})`);
  }
  if (NOTES) {
    const ns = NOTES[p.id];
    if (!Array.isArray(ns) || !ns.length) err(p.id, "NOTES 없음/비어 있음");
    else {
      if (ns.some((x) => !x || typeof x.code !== "string" || !x.code.trim() || x.code.startsWith("\n") || typeof x.note !== "string")) err(p.id, "NOTES code는 \\n으로 시작하지 않는 비어있지 않은 문자열, note는 문자열(빈 문자열 허용)");
      else if (ns.map((x) => x.code).join("\n") !== full.replace(/\n+$/, "")) err(p.id, "NOTES code 이어붙인 결과가 모범 코드와 다름");
    }
  }
  const o = (full.match(/\{/g) || []).length, c = (full.match(/\}/g) || []).length;
  if (o !== c) err(p.id, `중괄호 불일치 { ${o} / } ${c}`);
  console.log(`${fail === before ? "[OK]  " : "[FAIL]"} ${p.id} ${p.className}: blank ${nBlank}, check ${nChecks}, 중괄호 ${o}/${c}`);
}
if (fail) { console.log(`\n실패 ${fail}건`); process.exit(1); }
console.log("\n전체 통과");
