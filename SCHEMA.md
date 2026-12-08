# 알고리즘 시험 복습 웹 — 데이터 스키마

파일: `index.html`(UI) · `data.js`(문항) · `methods.js`(자바 메서드) · `check.mjs`(자체 검증)
모두 `file://`로 열려야 함 → `<script src="data.js">` 방식, ES module/fetch 금지.

## data.js

```js
window.PROBLEMS = [
  {
    id: "p023",              // "p" + 문제번호
    week: 11,                // 11~14
    topic: "DFS",            // DFS | 백트래킹 | BFS | 그리디 | 그래프 표현(BFS) | 유니온 파인드 | 위상 정렬 | 최소 신장 트리 | 최소 공통 조상
    no: "023",
    title: "연결 요소의 개수 구하기",
    className: "Link_Count",
    source: "prof",          // "prof": 교수 코드 파일 기반 | "slide": 교수 코드 없음, 슬라이드 기반 작성
    summary: {
      problem: "문제 한두 문장 요약",
      io: "입력/출력 핵심 (제약 포함)",
      analysis: ["1단계 문제 분석 요점", "..."],
      handSolve: ["2단계 손으로 풀기 요점", "..."],
      complexity: "O(N+M) 등 + 한 줄 이유",
      pitfalls: ["자주 틀리는 부분", "..."]
    },
    // 슬라이드 3단계 슈도코드. 정답 순서 그대로. Parsons(줄 순서 맞추기)에 씀
    pseudo: [ { indent: 0, text: "n(노드 개수) m(에지 개수)" }, { indent: 1, text: "..." } ],
    // 슈도코드 줄 묶음 + 해당 모범 Java 코드 발췌(호버 힌트). from/to = pseudo 인덱스(0부터, 양끝 포함)
    // 첫 from=0, 마지막 to=pseudo.length-1, 다음 from = 이전 to+1 (빈틈·겹침 없음). code = 모범 코드의 연속 부분 문자열(들여쓰기 유지)
    blocks: [ { from: 0, to: 2, code: "        int n = ...;" } ],
    // 4단계 코드. 슬라이드의 "직접 작성" 영역 = blank. 나머지 = code
    code: [
      { type: "code", text: "public class Link_Count {\n    ..." },   // 4칸 들여쓰기, \n 줄바꿈
      {
        type: "blank",
        id: "b1",
        indent: 8,                      // 이 빈칸의 기본 들여쓰기(칸 수)
        label: "연결 요소 세기 루프",      // 빈칸이 무엇을 하는지 짧게
        answer: "        int count = 0;\n        for (...) {\n ...",  // 모범 답안 (들여쓰기 포함)
        checks: [                       // 자동 채점 규칙. 모두 통과 = 정답
          { re: "count\\+\\+|count\\+=1|\\+\\+count", hint: "연결 요소를 셀 때 count를 1 늘려야 함" }
        ]
      },
      { type: "code", text: "..." }
    ]
  }
];
```

### tests (각 문항의 마지막 필드)
`tests: [{ in, out }]` — 브라우저 내 자바 컴파일러로 학생 코드를 돌릴 테스트. `in` = 표준입력 전문(`\n`으로 끝남), `out` = 기대 표준출력(선택, 처음엔 없을 수 있음).
`out`은 모범 답안 코드를 같은 인-브라우저 컴파일러로 실행해 생성한다. 비교는 줄 끝 공백, 앞뒤 빈 줄을 무시한다. 문항당 2개 이상.

### checks 규칙 (중요)
- 채점 전 사용자 코드에서 `//...` 주석, `/* */` 주석 제거 → **모든 공백·줄바꿈 제거** → 각 `re`를 `new RegExp(re)`로 test.
- 그러므로 re에는 공백을 넣지 않는다. 예: `for(inti=N-1;i>=0;i--)` 같은 형태로 매칭.
- 변수명은 스켈레톤에 이미 있는 것(count, A, K 등)은 고정, 반복 변수(i, j)는 `\\w+`로 느슨하게.
- 동치 표현 허용: `i++`/`++i`/`i+=1`, `queue.add`/`queue.offer`, `!visited[i]`/`visited[i]==false` 등은 `|`로.
- 핵심 로직마다 check 1개(보통 2~5개). 출력 형식 사소한 차이는 체크하지 않는다.
- 모범 답안은 반드시 자기 checks를 모두 통과해야 하고, 빈 문자열은 반드시 1개 이상 실패해야 함 (check.mjs가 검증).

## methods.js

```js
window.METHODS = [
  {
    id: "pq-add",
    cat: "PriorityQueue",        // 분류
    name: "pq.add(x) / pq.remove() / pq.poll() / pq.peek()",
    sig: "boolean add(E e)",
    desc: "설명 (한국어)",
    example: "PriorityQueue<Integer> pq = new PriorityQueue<>();\npq.add(3);",
    usedIn: ["p036"],            // 이 메서드가 나오는 문항 id
    quiz: [
      // write: 용도를 보고 코드 쓰기. answers는 공백 제거 후 정확 비교
      { type: "write", q: "우선순위 큐에서 가장 작은 값을 꺼내며 삭제", answers: ["pq.poll()", "pq.remove()"] },
      // output: 코드 보고 결과 맞히기. answers는 앞뒤 공백 trim + 연속 공백 1칸 후 비교
      { type: "output", q: "String[] s = \"10+20-30\".split(\"-\");\nSystem.out.println(s.length);", answers: ["2"] }
    ]
  }
];
```

## 진행 저장 (localStorage key: "algo-review-v2")
모든 진행 상태는 키 하나에 JSON 하나로 저장한다.
```
{
  version: 2,
  answers: {   // 답할 수 있는 항목마다 1개. 키: "<pid>:<blankId>" | "<pid>:write" | "m:<methodId>:<quizIdx>"
    "<key>": {
      code:  string,                          // 마지막으로 채점(제출)한 코드
      res:   "ok"|"ng"|"self-ok"|"self-ng",   // 채점 결과 (상태 태그·색은 이 값에서 계산)
      at:    number,                          // 마지막 채점 시각(ms)
      draft: string                           // 자동 저장된 편집기 내용 (code와 다를 수 있음)
    }
  },
  lastSeen: { "<pid>": "ISO 날짜" },
  last: { pid, tab } | null,                  // 마지막으로 연 문항·탭 ("이어서 하기")
  tab: { "<pid>": "concept|summary|write|blank|study" }  // 문항별 마지막 탭
}
```
- 편집기는 `draft ?? code ?? 기본값`(빈칸은 들여쓰기만, 전체 작성은 뼈대)으로 복원한다. draft는 입력 후 약 400ms 뒤 저장한다.
- 이전(마이그레이션): `algo-review-v2`가 없으면 `algo-review-v1`({results, lastSeen, subs})과 별도 키 `algo-write-<pid>`를 읽어 v2로 변환해 저장한다. results→`res`, subs→`code`/`at`, 작성 초안→`<pid>:write`의 `draft`. 옛 키는 지우지 않는다.

### 내보내기 / 불러오기 (기록 화면)
내보내기 파일 `algo-review-YYYY-MM-DD.json`:
```
{ format: "algo-review", version: 2, exportedAt: "ISO", 안내: "...",
  answers: { "<key>": { title, label, result, code, draft, answer, at: "ISO"|null } },
  lastSeen: { ... } }
```
- `title`, `label`, `answer`는 데이터에서 계산한 검토용 값이라 저장소에는 없고, 불러올 때 무시한다. `draft`는 `code`와 같으면 생략한다. 메서드 퀴즈의 `answer`는 정답들을 " / "로 이은 문자열이다.
- 불러오기는 `format === "algo-review"`와 `answers`가 객체인지 확인하고, 항목마다 문자열 `code`/`draft`, 허용된 `result`(`res`), ISO 문자열 또는 숫자 `at`만 받는다. 모르는 키·잘못된 항목은 건너뛴다. 확인 후 `answers`(와 유효한 `lastSeen`)를 통째로 바꾼다.

## concepts.js image 필드
- `image: { src: "img/<개념id>.svg", caption: "그림 설명 한 문장" }` (선택). 개념 페이지의 "그림" 섹션(예시 앞)에 표시된다.

## notes.js (코드 해석)
- `window.NOTES = { "<pid>": [ { code: "여러 줄 자바 코드", note: "해석 문장, 식별자는 `백틱`" }, ... ] }`
- 문항마다 `code`를 `\n`으로 이은 결과가 모범 코드(`fullAnswer`, 끝 개행 제외)와 같아야 한다. `check.mjs`가 검사한다. 해석이 없는 문항은 "코드 해석" 탭이 숨겨진다.
- `code`는 끝에 빈 줄(끝 `\n`)이 붙어도 된다(빈 줄은 앞 구간 끝에 붙이고, 구간이 빈 줄로 시작하지는 않는다).
- `note`가 빈 문자열이면 해석 없이 코드만 보이는 행이다(import, 클래스 선언 등 해석할 가치가 없는 구간).
