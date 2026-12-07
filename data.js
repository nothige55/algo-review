// 알고리즘 시험 복습 문항 데이터 (SCHEMA.md 참고)
window.PROBLEMS = [
  {
    "id": "p023",
    "week": 11,
    "topic": "DFS",
    "no": "023",
    "title": "연결 요소의 개수 구하기",
    "className": "Link_Count",
    "source": "prof",
    "summary": {
      "problem": "방향 없는 그래프에서 연결 요소(에지로 이어진 노드 집합)의 개수를 구한다.",
      "io": "입력: N(1~1,000), M, 에지 M개(u v). 출력: 연결 요소 개수 한 줄.",
      "analysis": [
        "N이 최대 1,000이라 O(N^2) 이하 알고리즘이면 모두 가능하다.",
        "연결 요소는 에지로 연결된 노드의 집합이다.",
        "DFS 한 번이 끝날 때까지 방문한 노드 전체가 연결 요소 하나다."
      ],
      "handSolve": [
        "그래프를 인접 리스트에 저장하고 방문 배열을 초기화한다. 무방향이라 에지를 양쪽에 저장한다.",
        "임의의 시작점(1)에서 DFS를 수행하면 1, 2, 5가 방문된다.",
        "방문하지 않은 노드(3)에서 다시 DFS를 수행하면 3, 4, 6이 방문된다.",
        "DFS를 시작한 횟수(2번)가 연결 요소의 개수다."
      ],
      "complexity": "O(N+M): 모든 노드와 에지를 한 번씩만 방문한다.",
      "pitfalls": [
        "무방향 그래프라 A[s].add(e)와 A[e].add(s)를 모두 해야 한다.",
        "count++는 DFS를 새로 시작하는 바깥 루프에서만 센다(DFS 내부 X).",
        "인접 리스트와 visited는 크기 n+1로 만들고 노드 번호가 1부터라 반복도 1부터 시작한다.",
        "교수 코드 원본에는 visited = new boolean[n + 1];6 처럼 오타 6이 붙어 있어 제거했다.",
        "깊은 재귀는 스택 오버플로에 유의한다."
      ]
    },
    "pseudo": [
      {
        "indent": 0,
        "text": "n(노드 개수) m(에지 개수)"
      },
      {
        "indent": 0,
        "text": "A(그래프 데이터 저장 인접 리스트)"
      },
      {
        "indent": 0,
        "text": "visited(방문 기록 저장 배열)"
      },
      {
        "indent": 0,
        "text": "for (n의 개수만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "A 인접 리스트의 각 ArrayList 초기화하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "for (m의 개수만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "A 인접 리스트에 그래프 데이터 저장하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "for (n의 개수만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "if (방문하지 않은 노드가 있으면) {"
      },
      {
        "indent": 2,
        "text": "연결 요소 개수++"
      },
      {
        "indent": 2,
        "text": "DFS 실행하기"
      },
      {
        "indent": 1,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "DFS {"
      },
      {
        "indent": 1,
        "text": "if (현재 노드 == 방문 노드) return;"
      },
      {
        "indent": 1,
        "text": "visited 배열에 현재 노드 방문 기록하기"
      },
      {
        "indent": 1,
        "text": "현재 노드의 연결 노드 중 방문하지 않은 노드로 DFS 실행하기"
      },
      {
        "indent": 1,
        "text": ">> 재귀 함수 형태"
      },
      {
        "indent": 0,
        "text": "}"
      }
    ],
    "blocks": [
      {
        "from": 0,
        "to": 2,
        "code": "        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        StringTokenizer st = new StringTokenizer(br.readLine());\n        int n = Integer.parseInt(st.nextToken());\n        int m = Integer.parseInt(st.nextToken());\n        A = new ArrayList[n + 1];\n        visited = new boolean[n + 1];"
      },
      {
        "from": 3,
        "to": 5,
        "code": "        for (int i = 1; i < n + 1; i++) { // 인접 리스트 초기화\n            A[i] = new ArrayList<Integer>();\n        }"
      },
      {
        "from": 6,
        "to": 8,
        "code": "        for (int i = 0; i < m; i++) {\n            st = new StringTokenizer(br.readLine());\n            int s = Integer.parseInt(st.nextToken());\n            int e = Integer.parseInt(st.nextToken());\n            A[s].add(e); // 양 방향 간선이므로 양쪽으로 간선을 더 해준다\n            A[e].add(s);\n        }"
      },
      {
        "from": 9,
        "to": 14,
        "code": "        int count = 0;\n        for (int i = 1; i < n + 1; i++) {\n            if (!visited[i]) { // 미 방문한 정점이 없을 때까지 반복\n                count++;\n                DFS(i);\n            }\n        }\n        System.out.println(count);"
      },
      {
        "from": 15,
        "to": 20,
        "code": "    static void DFS(int v) {\n        if (visited[v]) {\n            return;\n        }\n        visited[v] = true;\n        for (int i : A[v]) {\n            if (visited[i] == false) { // 연결 정점 중 방문하지 않았던 정점만 탐색함\n                DFS(i);\n            }\n        }\n    }"
      }
    ],
    "code": [
      {
        "type": "code",
        "text": "import java.io.*;\nimport java.util.*;\n\npublic class Link_Count {\n    static ArrayList<Integer>[] A;\n    static boolean visited[];\n\n    public static void main(String[] args) throws IOException {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        StringTokenizer st = new StringTokenizer(br.readLine());\n        int n = Integer.parseInt(st.nextToken());\n        int m = Integer.parseInt(st.nextToken());\n        A = new ArrayList[n + 1];\n        visited = new boolean[n + 1];\n        for (int i = 1; i < n + 1; i++) { // 인접 리스트 초기화\n            A[i] = new ArrayList<Integer>();\n        }\n        for (int i = 0; i < m; i++) {\n            st = new StringTokenizer(br.readLine());\n            int s = Integer.parseInt(st.nextToken());\n            int e = Integer.parseInt(st.nextToken());\n            A[s].add(e); // 양 방향 간선이므로 양쪽으로 간선을 더 해준다\n            A[e].add(s);\n        }\n        int count = 0;\n"
      },
      {
        "type": "blank",
        "id": "b1",
        "indent": 8,
        "label": "미방문 노드마다 DFS 시작하며 연결 요소 세기",
        "answer": "        for (int i = 1; i < n + 1; i++) {\n            if (!visited[i]) { // 미 방문한 정점이 없을 때까지 반복\n                count++;\n                DFS(i);\n            }\n        }",
        "checks": [
          {
            "re": "for\\(int\\w+=1;\\w+(<n\\+1|<=n)",
            "hint": "노드 번호 1부터 n까지 모두 살펴보는 반복문이 필요함"
          },
          {
            "re": "!visited\\[\\w+\\]|visited\\[\\w+\\]==false",
            "hint": "아직 방문하지 않은 노드인지 조건으로 확인해야 함"
          },
          {
            "re": "count\\+\\+|count\\+=1|\\+\\+count|count=count\\+1",
            "hint": "새 DFS를 시작할 때마다 연결 요소 개수를 1 늘려야 함"
          },
          {
            "re": "DFS\\(\\w+\\)",
            "hint": "방문하지 않은 노드에서 DFS를 호출해야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n        System.out.println(count);\n    }\n\n    static void DFS(int v) {\n"
      },
      {
        "type": "blank",
        "id": "b2",
        "indent": 8,
        "label": "DFS 재귀 본문",
        "answer": "        if (visited[v]) {\n            return;\n        }\n        visited[v] = true;\n        for (int i : A[v]) {\n            if (visited[i] == false) { // 연결 정점 중 방문하지 않았던 정점만 탐색함\n                DFS(i);\n            }\n        }",
        "checks": [
          {
            "re": "return",
            "hint": "이미 방문한 노드면 바로 반환하는 종료 조건이 필요함"
          },
          {
            "re": "visited\\[v\\]=true",
            "hint": "현재 노드를 방문 처리해야 함"
          },
          {
            "re": "for\\(int\\w+:A\\[v\\]\\)",
            "hint": "현재 노드의 인접 노드를 모두 순회해야 함"
          },
          {
            "re": "!visited\\[\\w+\\]|visited\\[\\w+\\]==false",
            "hint": "인접 노드 중 방문하지 않은 것만 다시 탐색해야 함"
          },
          {
            "re": "DFS\\(\\w+\\)",
            "hint": "인접 노드로 DFS를 재귀 호출해야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n    }\n}"
      }
    ],
    "tests": [
      {
        "in": "6 5\n1 2\n2 5\n5 1\n3 4\n4 6\n",
        "out": "2\n"
      },
      {
        "in": "6 8\n1 2\n2 5\n5 1\n3 4\n4 6\n5 4\n2 4\n2 3\n",
        "out": "1\n"
      },
      {
        "in": "5 0\n",
        "out": "5\n"
      },
      {
        "in": "1 0\n",
        "out": "1\n"
      }
    ]
  },
  {
    "id": "p026",
    "week": 11,
    "topic": "백트래킹",
    "no": "026",
    "title": "N과 M",
    "className": "NandM",
    "source": "prof",
    "summary": {
      "problem": "1부터 N까지 자연수 중 중복 없이 M개를 고른 길이 M의 수열을 사전순으로 모두 출력한다.",
      "io": "입력: N, M(1≤M≤N≤8). 출력: 조건을 만족하는 수열을 한 줄에 하나씩, 숫자는 공백으로 구분.",
      "analysis": [
        "현재 수열에 추가할 수 있는 자연수를 차례로 탐색한다.",
        "이미 쓴 수면 그 선택은 건너뛰고(가지치기) 이전 단계로 돌아간다.",
        "수열 길이가 M이 되면 출력한다."
      ],
      "handSolve": [
        "가능한 선택지(1, 2, 3, 4)를 탐색한다.",
        "이미 사용한 수는 가지치기로 탐색을 중단한다.",
        "길이가 M이 되면 수열을 출력한다.",
        "출력하거나 가지치기한 뒤에는 이전 단계로 돌아가 다른 선택지를 시도한다."
      ],
      "complexity": "O(N!/(N-M)!): 길이 M의 순열 개수만큼 출력하므로 N≤8에서만 가능하다.",
      "pitfalls": [
        "S에는 0-based 인덱스(i)를 넣고 출력할 때 +1 한다.",
        "재귀 호출 뒤에 V[i] = false로 사용 표시를 되돌려야 다른 경로에서 다시 쓸 수 있다(백트래킹의 핵심).",
        "재귀는 length + 1로 호출하고, length == M이면 출력 후 return 해야 한다.",
        "for를 0부터 돌리므로 사전순(오름차순) 출력이 자동으로 보장된다."
      ]
    },
    "pseudo": [
      {
        "indent": 0,
        "text": "N, M(1~N까지 자연수를 선택하여 길이가 M인 수열 모두 구하기)"
      },
      {
        "indent": 0,
        "text": "V(숫자 사용 여부 저장 배열)"
      },
      {
        "indent": 0,
        "text": "S(수열 정보 저장 배열)"
      },
      {
        "indent": 0,
        "text": "백트래킹 실행(매개변수: 수열의 길이)"
      },
      {
        "indent": 0,
        "text": "backtracking(수열 길이) {"
      },
      {
        "indent": 1,
        "text": "// 백트래킹 상세 구현하기"
      },
      {
        "indent": 1,
        "text": "if (길이가 M인 수열이 만들어진 경우)"
      },
      {
        "indent": 2,
        "text": "수열 정보 출력 및 함수 반환"
      },
      {
        "indent": 1,
        "text": "for (1~N까지 자연수 탐색) {"
      },
      {
        "indent": 2,
        "text": "if (아직 수열에 포함되지 않은 수인 경우) {"
      },
      {
        "indent": 3,
        "text": "V 배열에 수 사용 표시"
      },
      {
        "indent": 3,
        "text": "수열에 수 추가"
      },
      {
        "indent": 3,
        "text": "수열 길이는 1 증가시키고 backtracking 함수 재귀 호출"
      },
      {
        "indent": 3,
        "text": "V 배열에 수 사용 표시 제거"
      },
      {
        "indent": 2,
        "text": "}"
      },
      {
        "indent": 1,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "printArray() {"
      },
      {
        "indent": 1,
        "text": "// 수열 내용 출력"
      },
      {
        "indent": 1,
        "text": "for() {"
      },
      {
        "indent": 2,
        "text": "숫자에 공백을 붙여 출력"
      },
      {
        "indent": 1,
        "text": "}"
      },
      {
        "indent": 1,
        "text": "줄 바꿈"
      },
      {
        "indent": 0,
        "text": "}"
      }
    ],
    "blocks": [
      {
        "from": 0,
        "to": 3,
        "code": "        Scanner sc = new Scanner(System.in);\n        N = sc.nextInt();\n        M = sc.nextInt();\n        S = new int[N];\n        V = new boolean[N];\n        backtracking(0);"
      },
      {
        "from": 4,
        "to": 16,
        "code": "    private static void backtracking(int length) {\n        if (length == M) {  // 길이가 M인 수열이 만들어진 경우\n            printArray();\n            return;\n        }\n        for (int i = 0; i < N; i++) {\n            if (!V[i]) {\n                V[i] = true;    // 수 사용여부 저장\n                S[length] = i;  // 수열에 수 사용하기\n                backtracking(length + 1);\n                V[i] = false;   // 수 반납여부 저장\n            }\n        }\n    }"
      },
      {
        "from": 17,
        "to": 23,
        "code": "    private static void printArray() {  // 수열 내용 출력\n        for (int i = 0; i < M; i++) {\n            System.out.print(S[i] + 1 + \" \");\n        }\n        System.out.println();\n    }"
      }
    ],
    "code": [
      {
        "type": "code",
        "text": "import java.util.Scanner;\n\npublic class NandM {\n    static int N, M;\n    static boolean[] V; // 숫자 사용 여부 저장\n    static int[] S;     // 수열 정보 저장\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        N = sc.nextInt();\n        M = sc.nextInt();\n        S = new int[N];\n        V = new boolean[N];\n        backtracking(0);\n    }\n\n    private static void backtracking(int length) {\n        if (length == M) {  // 길이가 M인 수열이 만들어진 경우\n            printArray();\n            return;\n        }\n"
      },
      {
        "type": "blank",
        "id": "b1",
        "indent": 8,
        "label": "선택지 탐색, 사용 표시, 재귀, 표시 복구",
        "answer": "        for (int i = 0; i < N; i++) {\n            if (!V[i]) {\n                V[i] = true;    // 수 사용여부 저장\n                S[length] = i;  // 수열에 수 사용하기\n                backtracking(length + 1);\n                V[i] = false;   // 수 반납여부 저장\n            }\n        }",
        "checks": [
          {
            "re": "for\\(int\\w+=0;\\w+(<N|<=N-1)",
            "hint": "0부터 N-1까지 모든 선택지를 순회해야 함"
          },
          {
            "re": "!V\\[\\w+\\]|V\\[\\w+\\]==false",
            "hint": "아직 수열에 쓰지 않은 수인지 확인해야 함"
          },
          {
            "re": "V\\[\\w+\\]=true",
            "hint": "선택한 수를 사용 표시해야 함"
          },
          {
            "re": "S\\[length\\]=\\w+",
            "hint": "현재 길이 위치(S[length])에 선택한 수를 기록해야 함"
          },
          {
            "re": "backtracking\\(length\\+1\\)",
            "hint": "수열 길이를 1 늘려 재귀 호출해야 함"
          },
          {
            "re": "V\\[\\w+\\]=false",
            "hint": "재귀가 끝나면 사용 표시를 되돌려야 함(백트래킹)"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n    }\n\n    private static void printArray() {  // 수열 내용 출력\n"
      },
      {
        "type": "blank",
        "id": "b2",
        "indent": 8,
        "label": "수열 한 줄 출력",
        "answer": "        for (int i = 0; i < M; i++) {\n            System.out.print(S[i] + 1 + \" \");\n        }\n        System.out.println();",
        "checks": [
          {
            "re": "for\\(int\\w+=0;\\w+<M",
            "hint": "수열 길이 M만큼 반복해야 함"
          },
          {
            "re": "System\\.out\\.print\\(S\\[\\w+\\]",
            "hint": "S 배열의 값을 출력해야 함"
          },
          {
            "re": "S\\[\\w+\\]\\+1",
            "hint": "S에는 0-based로 저장했으므로 출력할 때 +1 해야 함"
          },
          {
            "re": "System\\.out\\.println\\(\\)",
            "hint": "수열 하나를 출력한 뒤 줄바꿈이 필요함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n    }\n}"
      }
    ],
    "tests": [
      {
        "in": "3 1\n",
        "out": "1 \n2 \n3 \n"
      },
      {
        "in": "4 2\n",
        "out": "1 2 \n1 3 \n1 4 \n2 1 \n2 3 \n2 4 \n3 1 \n3 2 \n3 4 \n4 1 \n4 2 \n4 3 \n"
      },
      {
        "in": "3 3\n",
        "out": "1 2 3 \n1 3 2 \n2 1 3 \n2 3 1 \n3 1 2 \n3 2 1 \n"
      },
      {
        "in": "1 1\n",
        "out": "1 \n"
      }
    ]
  },
  {
    "id": "p029",
    "week": 11,
    "topic": "BFS",
    "no": "029",
    "title": "DFS와 BFS 프로그램",
    "className": "DFS_BFS",
    "source": "prof",
    "summary": {
      "problem": "그래프를 DFS와 BFS로 각각 탐색한 방문 순서를 출력한다. 갈 수 있는 노드가 여럿이면 번호가 작은 것부터 방문한다.",
      "io": "입력: N(1~1,000), M(~10,000), 시작 노드 V, 양방향 에지 M개(중복 가능). 출력: 첫 줄 DFS 순서, 둘째 줄 BFS 순서.",
      "analysis": [
        "DFS와 BFS를 구현할 수 있는지 묻는 기본 문제다.",
        "작은 번호부터 방문하려면 인접 리스트를 오름차순 정렬해야 한다."
      ],
      "handSolve": [
        "인접 리스트에 그래프를 양방향으로 저장한다.",
        "DFS: 방문 배열 체크와 탐색 노드 기록을 하며, 인접 노드를 오름차순 정렬한 뒤 재귀 호출한다.",
        "BFS: 같은 방식으로 오름차순 정렬된 노드를 큐에 삽입하며 진행한다.",
        "DFS와 BFS를 마치면 각각 기록한 방문 순서를 출력한다."
      ],
      "complexity": "O(N+M) (정렬 포함 시 O(N+M log M)): 각 노드와 에지를 한 번씩 방문한다.",
      "pitfalls": [
        "DFS 실행 후 visited를 반드시 다시 초기화(new boolean[N+1])하고 BFS를 돌려야 한다.",
        "BFS는 큐에 넣을 때 방문 표시를 해야 중복 삽입을 막는다.",
        "인접 리스트 정렬(Collections.sort)을 빼먹으면 번호 순서가 어긋난다.",
        "DFS는 노드를 출력하고 방문 표시한 뒤 인접 노드를 탐색한다."
      ]
    },
    "pseudo": [
      {
        "indent": 0,
        "text": "N(노드 개수) M(에지 개수) Start(시작점)"
      },
      {
        "indent": 0,
        "text": "A(그래프 데이터 저장 인접 리스트) visited(방문 기록 저장 배열)"
      },
      {
        "indent": 0,
        "text": "for (N의 개수만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "A 인접 리스트의 각 ArrayList 초기화하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "for (M의 개수만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "A 인접 리스트에 그래프 데이터 저장하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "// 방문할 수 있는 노드가 여러 개일 경우에는 번호가 작은 것부터 먼저 방문하기 위해 정렬하기"
      },
      {
        "indent": 0,
        "text": "for (N의 개수만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "각 노드의 관련된 에지를 정렬하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "visited 배열 초기화하기"
      },
      {
        "indent": 0,
        "text": "DFS(Start) 실행하기"
      },
      {
        "indent": 0,
        "text": "visited 배열 초기화하기"
      },
      {
        "indent": 0,
        "text": "BFS(Start) 실행하기"
      },
      {
        "indent": 0,
        "text": "DFS {"
      },
      {
        "indent": 1,
        "text": "현재 노드 출력하기"
      },
      {
        "indent": 1,
        "text": "visited 배열에 현재 노드 방문 기록하기"
      },
      {
        "indent": 1,
        "text": "현재 노드의 연결 노드 중 방문하지 않은 노드로 DFS 실행하기"
      },
      {
        "indent": 1,
        "text": ">> 재귀 함수 형태"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "BFS {"
      },
      {
        "indent": 1,
        "text": "큐 자료구조에 시작 노드 삽입하기(add 연산)"
      },
      {
        "indent": 1,
        "text": "visited 배열에 현재 노드 방문 기록하기"
      },
      {
        "indent": 1,
        "text": "while (큐가 비어 있지 않을 때까지) {"
      },
      {
        "indent": 2,
        "text": "큐에서 노드 데이터를 가져오기 (poll 연산)"
      },
      {
        "indent": 2,
        "text": "가져온 노드 출력하기"
      },
      {
        "indent": 2,
        "text": "현재 노드의 연결 노드 중 미방문 노드를 큐에 삽입(add 연산)하고 방문 배열에 기록하기"
      },
      {
        "indent": 1,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "}"
      }
    ],
    "blocks": [
      {
        "from": 0,
        "to": 1,
        "code": "        int N = scan.nextInt(); // 정점의 수\n        int M = scan.nextInt(); // 간선의 수\n        int Start = scan.nextInt(); // 시작점\n        A = new ArrayList[N + 1];"
      },
      {
        "from": 2,
        "to": 4,
        "code": "        for (int i = 1; i <= N; i++) {\n            A[i] = new ArrayList<Integer>();\n        }"
      },
      {
        "from": 5,
        "to": 7,
        "code": "        for (int i = 0; i < M; i++) {\n            int S = scan.nextInt();\n            int E = scan.nextInt();\n            A[S].add(E);\n            A[E].add(S);\n        }"
      },
      {
        "from": 8,
        "to": 11,
        "code": "        // 방문할 수 있는 정점이 여러 개인 경우에는 번호가 작은 것을 먼저 방문하기 위해 정렬\n        for (int i = 1; i <= N; i++) {\n            Collections.sort(A[i]);\n        }"
      },
      {
        "from": 12,
        "to": 15,
        "code": "        visited = new boolean[N + 1];  // 방문 배열 초기화\n        DFS(Start);\n        System.out.println();\n        visited = new boolean[N + 1];  // 방문 배열 초기화\n        BFS(Start);\n        System.out.println();"
      },
      {
        "from": 16,
        "to": 21,
        "code": "    public static void DFS(int node) {\n        System.out.print(node + \" \");\n        visited[node] = true;\n        for (int i : A[node]) {\n            if (!visited[i]) {\n                DFS(i);\n            }\n        }\n    }"
      },
      {
        "from": 22,
        "to": 30,
        "code": "    private static void BFS(int node) {\n        Queue<Integer> queue = new LinkedList<Integer>();\n        queue.add(node);\n        visited[node] = true;\n\n        while (!queue.isEmpty()) {\n            int now_node = queue.poll();\n            System.out.print(now_node + \" \");\n            for (int i : A[now_node]) {\n                if (!visited[i]) {\n                    visited[i] = true;\n                    queue.add(i);\n                }\n            }\n        }\n    }"
      }
    ],
    "code": [
      {
        "type": "code",
        "text": "import java.util.*;\n\npublic class DFS_BFS {\n    static boolean visited[];\n    static ArrayList<Integer>[] A;\n\n    public static void main(String[] args) {\n        Scanner scan = new Scanner(System.in);\n        int N = scan.nextInt(); // 정점의 수\n        int M = scan.nextInt(); // 간선의 수\n        int Start = scan.nextInt(); // 시작점\n        A = new ArrayList[N + 1];\n        for (int i = 1; i <= N; i++) {\n            A[i] = new ArrayList<Integer>();\n        }\n        for (int i = 0; i < M; i++) {\n            int S = scan.nextInt();\n            int E = scan.nextInt();\n            A[S].add(E);\n            A[E].add(S);\n        }\n        // 방문할 수 있는 정점이 여러 개인 경우에는 번호가 작은 것을 먼저 방문하기 위해 정렬\n        for (int i = 1; i <= N; i++) {\n            Collections.sort(A[i]);\n        }\n"
      },
      {
        "type": "blank",
        "id": "b1",
        "indent": 8,
        "label": "방문 배열 초기화 후 DFS, BFS 실행·출력",
        "answer": "        visited = new boolean[N + 1];  // 방문 배열 초기화\n        DFS(Start);\n        System.out.println();\n        visited = new boolean[N + 1];  // 방문 배열 초기화\n        BFS(Start);\n        System.out.println();",
        "checks": [
          {
            "re": "visited=newboolean\\[N\\+1\\];.*visited=newboolean\\[N\\+1\\];",
            "hint": "DFS 전과 BFS 전에 방문 배열을 각각 새로 초기화해야 함"
          },
          {
            "re": "DFS\\(Start\\)",
            "hint": "시작점으로 DFS를 호출해야 함"
          },
          {
            "re": "BFS\\(Start\\)",
            "hint": "시작점으로 BFS를 호출해야 함"
          },
          {
            "re": "DFS\\(Start\\);System\\.out\\.println\\(\\);.*BFS\\(Start\\)",
            "hint": "DFS 결과를 출력한 줄을 끝낸(줄바꿈) 뒤 BFS를 실행해야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n    }\n\n    // DFS 구현\n    public static void DFS(int node) {\n"
      },
      {
        "type": "blank",
        "id": "b2",
        "indent": 8,
        "label": "DFS 재귀 본문",
        "answer": "        System.out.print(node + \" \");\n        visited[node] = true;\n        for (int i : A[node]) {\n            if (!visited[i]) {\n                DFS(i);\n            }\n        }",
        "checks": [
          {
            "re": "System\\.out\\.print\\(node",
            "hint": "현재 노드를 출력해야 함"
          },
          {
            "re": "visited\\[node\\]=true",
            "hint": "현재 노드를 방문 처리해야 함"
          },
          {
            "re": "for\\(int\\w+:A\\[node\\]\\)",
            "hint": "현재 노드의 인접 노드를 순회해야 함"
          },
          {
            "re": "!visited\\[\\w+\\]|visited\\[\\w+\\]==false",
            "hint": "방문하지 않은 인접 노드만 탐색해야 함"
          },
          {
            "re": "DFS\\(\\w+\\)",
            "hint": "인접 노드로 DFS를 재귀 호출해야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n    }\n\n    // BFS 구현\n    private static void BFS(int node) {\n        Queue<Integer> queue = new LinkedList<Integer>();\n"
      },
      {
        "type": "blank",
        "id": "b3",
        "indent": 8,
        "label": "큐 기반 BFS 본문",
        "answer": "        queue.add(node);\n        visited[node] = true;\n\n        while (!queue.isEmpty()) {\n            int now_node = queue.poll();\n            System.out.print(now_node + \" \");\n            for (int i : A[now_node]) {\n                if (!visited[i]) {\n                    visited[i] = true;\n                    queue.add(i);\n                }\n            }\n        }",
        "checks": [
          {
            "re": "queue\\.(add|offer)\\(node\\)",
            "hint": "시작 노드를 큐에 먼저 넣어야 함"
          },
          {
            "re": "visited\\[node\\]=true",
            "hint": "시작 노드를 방문 처리해야 함"
          },
          {
            "re": "while\\(!queue\\.isEmpty\\(\\)\\)|while\\(queue\\.size\\(\\)>0\\)|while\\(queue\\.isEmpty\\(\\)==false\\)",
            "hint": "큐가 빌 때까지 반복해야 함"
          },
          {
            "re": "=queue\\.(poll|remove)\\(\\)",
            "hint": "큐에서 노드를 꺼내야 함"
          },
          {
            "re": "System\\.out\\.print\\(\\w+",
            "hint": "꺼낸 노드를 출력해야 함"
          },
          {
            "re": "for\\(int\\w+:A\\[\\w+\\]\\)",
            "hint": "꺼낸 노드의 인접 노드를 순회해야 함"
          },
          {
            "re": "!visited\\[\\w+\\]|visited\\[\\w+\\]==false",
            "hint": "방문하지 않은 인접 노드만 큐에 넣어야 함"
          },
          {
            "re": "visited\\[\\w+\\]=true;queue\\.(add|offer)\\(\\w+\\)|queue\\.(add|offer)\\(\\w+\\);visited\\[\\w+\\]=true",
            "hint": "인접 노드를 큐에 넣을 때 방문 표시도 함께 해야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n    }\n}"
      }
    ],
    "tests": [
      {
        "in": "4 5 1\n1 2\n1 3\n1 4\n2 4\n3 4\n",
        "out": "1 2 4 3 \n1 2 3 4 \n"
      },
      {
        "in": "5 5 3\n5 4\n5 2\n1 2\n3 4\n3 1\n",
        "out": "3 1 2 5 4 \n3 1 4 2 5 \n"
      },
      {
        "in": "5 2 1\n1 2\n4 5\n",
        "out": "1 2 \n1 2 \n"
      },
      {
        "in": "1 0 1\n",
        "out": "1 \n1 \n"
      }
    ]
  },
  {
    "id": "p035",
    "week": 12,
    "topic": "그리디",
    "no": "035",
    "title": "동전 개수의 최솟값 구하기",
    "className": "Coin_Min",
    "source": "prof",
    "summary": {
      "problem": "N종류 동전으로 합 K를 만들 때 필요한 동전 개수의 최솟값을 구한다. 동전 개수는 충분히 많다.",
      "io": "입력: N(≤10), K(≤1억), 오름차순 동전 가치 A_i (A_1=1, A_i는 A_{i-1}의 배수). 출력: 최소 동전 개수.",
      "analysis": [
        "뒤 동전 가치가 앞 동전의 배수라는 조건 덕분에 그리디가 성립한다.",
        "가장 가치가 큰 동전부터 차례로 쓰면 개수가 최소가 된다."
      ],
      "handSolve": [
        "가치가 큰 동전부터 내림차순으로 K보다 작거나 같은 동전을 찾는다.",
        "그 동전 가치로 K를 나눈 몫은 동전 개수에 더하고, 나머지는 K로 갱신한다.",
        "나머지가 0이 될 때까지 반복한다."
      ],
      "complexity": "O(N): 동전 종류를 한 번씩만 훑는다.",
      "pitfalls": [
        "배열이 오름차순이므로 인덱스를 N-1부터 0까지 거꾸로 돌려야 한다.",
        "K를 나눈 몫을 count에 더하고, K는 K % A[i]로 갱신해야 한다(순서 주의: 몫 먼저).",
        "A[i] <= K 조건 없이 나눠도 몫이 0이라 결과는 같지만, 조건을 두는 것이 의도다.",
        "그리디는 배수 조건이 있을 때만 정당하다."
      ]
    },
    "pseudo": [
      {
        "indent": 0,
        "text": "N(동전 개수) K(목표 금액)"
      },
      {
        "indent": 0,
        "text": "A(동전 데이터 배열)"
      },
      {
        "indent": 0,
        "text": "for(N만큼 반복하기)"
      },
      {
        "indent": 0,
        "text": "{"
      },
      {
        "indent": 1,
        "text": "A 배열 저장하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "// 가치가 큰 동전부터 선택해야 개수를 최소로 구성할 수 있음"
      },
      {
        "indent": 0,
        "text": "for(N만큼 반복 → N - 1 ~ 0으로 역순으로 반복하기) {"
      },
      {
        "indent": 1,
        "text": "if(현재 K보다 동전 가치가 작거나 같으면) {"
      },
      {
        "indent": 2,
        "text": "동전수 += 목표 금액 / 현재 동전 가치"
      },
      {
        "indent": 2,
        "text": "목표 금액 = 목표 금액 % 현재 동전 가치"
      },
      {
        "indent": 1,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "누적된 동전 수 출력하기"
      }
    ],
    "blocks": [
      {
        "from": 0,
        "to": 1,
        "code": "        int N = sc.nextInt();\n        int K = sc.nextInt();\n        int[] A = new int[N];"
      },
      {
        "from": 2,
        "to": 5,
        "code": "        for (int i = 0; i < N; i++) {\n            A[i] = sc.nextInt();\n        }"
      },
      {
        "from": 6,
        "to": 12,
        "code": "        int count = 0;\n        for (int i = N - 1; i >= 0; i--) {\n            if (A[i] <= K) {\n                count += (K / A[i]);\n                K = K % A[i];\n            }\n        }"
      },
      {
        "from": 13,
        "to": 13,
        "code": "        System.out.println(count);"
      }
    ],
    "code": [
      {
        "type": "code",
        "text": "import java.util.Scanner;\n\npublic class Coin_Min {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int N = sc.nextInt();\n        int K = sc.nextInt();\n        int[] A = new int[N];\n        for (int i = 0; i < N; i++) {\n            A[i] = sc.nextInt();\n        }\n"
      },
      {
        "type": "blank",
        "id": "b1",
        "indent": 8,
        "label": "큰 동전부터 그리디로 개수 세기",
        "answer": "        int count = 0;\n        for (int i = N - 1; i >= 0; i--) {\n            if (A[i] <= K) {\n                count += (K / A[i]);\n                K = K % A[i];\n            }\n        }",
        "checks": [
          {
            "re": "intcount=0",
            "hint": "동전 개수를 누적할 count를 0으로 초기화해야 함"
          },
          {
            "re": "for\\(int\\w+=N-1;\\w+(>=0|>-1);(\\w+--|--\\w+|\\w+-=1)\\)",
            "hint": "가치가 큰 동전부터 N-1에서 0까지 거꾸로 순회해야 함"
          },
          {
            "re": "A\\[\\w+\\]<=K",
            "hint": "현재 K보다 작거나 같은 동전만 사용해야 함"
          },
          {
            "re": "count\\+=\\(?K/A\\[\\w+\\]\\)?|count=count\\+\\(?K/A\\[\\w+\\]\\)?",
            "hint": "K를 동전 가치로 나눈 몫을 count에 더해야 함"
          },
          {
            "re": "K=K%A\\[\\w+\\]|K%=A\\[\\w+\\]",
            "hint": "남은 금액을 나머지(K % 동전 가치)로 갱신해야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n        System.out.println(count);\n    }\n}"
      }
    ],
    "tests": [
      {
        "in": "10 4200\n1\n5\n10\n50\n100\n500\n1000\n5000\n10000\n50000\n",
        "out": "6\n"
      },
      {
        "in": "10 4790\n1\n5\n10\n50\n100\n500\n1000\n5000\n10000\n50000\n",
        "out": "12\n"
      },
      {
        "in": "3 3\n1\n5\n10\n",
        "out": "3\n"
      },
      {
        "in": "1 7\n1\n",
        "out": "7\n"
      }
    ]
  },
  {
    "id": "p036",
    "week": 12,
    "topic": "그리디",
    "no": "036",
    "title": "카드 정렬하기",
    "className": "Card_Sort",
    "source": "prof",
    "summary": {
      "problem": "N개의 숫자 카드 묶음을 두 묶음씩 합쳐 하나로 만들 때 필요한 최소 비교 횟수(합쳐진 크기의 합)를 구한다.",
      "io": "입력: N(≤100,000), 각 묶음 크기(≤1,000). 출력: 최소 비교 횟수.",
      "analysis": [
        "먼저 합쳐진 묶음일수록 비교 횟수에 여러 번 더해져 영향이 크다.",
        "크기가 가장 작은 두 묶음부터 합치는 것이 최적이다.",
        "합친 묶음을 다시 넣고 가장 작은 둘을 다시 뽑아야 하므로 삽입·삭제·정렬이 잦다. 우선순위 큐를 쓴다."
      ],
      "handSolve": [
        "가장 작은 두 묶음을 뽑아 합친다.",
        "합친 묶음을 다시 우선순위 큐에 넣는다.",
        "묶음이 1개만 남을 때까지 반복하며 합친 크기를 누적한다."
      ],
      "complexity": "O(N log N): 우선순위 큐 삽입·삭제가 각 O(log N)이고 N-1번 합친다.",
      "pitfalls": [
        "N=1이면 합칠 일이 없어 0을 출력해야 한다. while 조건을 size() != 1로 두면 자연히 0이다.",
        "합친 값(data1+data2)을 sum에 더하고 다시 큐에 add 해야 한다.",
        "합계가 커질 수 있어 N이 크면 int 범위를 의식해야 한다(이 문제 범위에서는 int로 충분)."
      ]
    },
    "pseudo": [
      {
        "indent": 0,
        "text": "N(카드 묶음 개수)"
      },
      {
        "indent": 0,
        "text": "pq(우선순위 큐)"
      },
      {
        "indent": 0,
        "text": "for(N만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "우선순위 큐에 데이터 저장하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "// 자동 정렬에 따라 작은 카드 묶음 2개를 쉽게 뽑을 수 있음"
      },
      {
        "indent": 0,
        "text": "while(우선순위 큐 크기가 1이 될 때까지) {"
      },
      {
        "indent": 1,
        "text": "2개 카드 묶음을 큐에서 뽑음(remove 연산)"
      },
      {
        "indent": 1,
        "text": "2개 카드 묶음을 합치는 데 필요한 비교 횟수를 결과값에 더함"
      },
      {
        "indent": 1,
        "text": "2개 카드 묶음의 합을 우선순위 큐에 다시 넣음(add 연산)"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "누적된 비교 횟수 출력하기"
      }
    ],
    "blocks": [
      {
        "from": 0,
        "to": 1,
        "code": "        int N = sc.nextInt(); // 카드 묶음의 수 저장\n        PriorityQueue<Integer> pq = new PriorityQueue<>();"
      },
      {
        "from": 2,
        "to": 4,
        "code": "        for (int i = 0; i < N; i++) {\n            int data = sc.nextInt();\n            pq.add(data);\n        }"
      },
      {
        "from": 5,
        "to": 10,
        "code": "        int data1 = 0;\n        int data2 = 0;\n        int sum = 0;\n\n        while (pq.size() != 1) {\n            data1 = pq.remove();\n            data2 = pq.remove();\n            sum += data1 + data2;\n            pq.add(data1 + data2);\n        }"
      },
      {
        "from": 11,
        "to": 11,
        "code": "        System.out.println(sum);"
      }
    ],
    "code": [
      {
        "type": "code",
        "text": "import java.util.PriorityQueue;\nimport java.util.Scanner;\n\npublic class Card_Sort {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int N = sc.nextInt(); // 카드 묶음의 수 저장\n        PriorityQueue<Integer> pq = new PriorityQueue<>();\n        for (int i = 0; i < N; i++) {\n            int data = sc.nextInt();\n            pq.add(data);\n        }\n"
      },
      {
        "type": "blank",
        "id": "b1",
        "indent": 8,
        "label": "가장 작은 두 묶음을 합치기 반복",
        "answer": "        int data1 = 0;\n        int data2 = 0;\n        int sum = 0;\n\n        while (pq.size() != 1) {\n            data1 = pq.remove();\n            data2 = pq.remove();\n            sum += data1 + data2;\n            pq.add(data1 + data2);\n        }",
        "checks": [
          {
            "re": "sum=0",
            "hint": "비교 횟수를 누적할 sum을 0으로 초기화해야 함"
          },
          {
            "re": "while\\(pq\\.size\\(\\)!=1\\)|while\\(pq\\.size\\(\\)>1\\)|while\\(pq\\.size\\(\\)>=2\\)",
            "hint": "묶음이 1개 남을 때까지 반복해야 함"
          },
          {
            "re": "=pq\\.(remove|poll)\\(\\).*=pq\\.(remove|poll)\\(\\)",
            "hint": "우선순위 큐에서 가장 작은 두 묶음을 꺼내야 함"
          },
          {
            "re": "sum\\+=\\(?\\w+\\+\\w+\\)?|sum=sum\\+\\(?\\w+\\+\\w+\\)?",
            "hint": "두 묶음의 합을 sum에 더해야 함"
          },
          {
            "re": "pq\\.(add|offer)\\(\\w+(\\+\\w+)?\\)",
            "hint": "합친 묶음을 우선순위 큐에 다시 넣어야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n        System.out.println(sum);\n    }\n}"
      }
    ],
    "tests": [
      {
        "in": "3\n10\n20\n40\n",
        "out": "100\n"
      },
      {
        "in": "4\n5\n5\n5\n5\n",
        "out": "40\n"
      },
      {
        "in": "5\n30\n10\n20\n40\n10\n",
        "out": "240\n"
      },
      {
        "in": "1\n7\n",
        "out": "0\n"
      }
    ]
  },
  {
    "id": "p039",
    "week": 12,
    "topic": "그리디",
    "no": "039",
    "title": "최솟값을 만드는 괄호 배치 찾기",
    "className": "Min_Make",
    "source": "prof",
    "summary": {
      "problem": "양수, +, - 로 이뤄진 식에 괄호를 적절히 넣어 식의 값을 최소로 만든다.",
      "io": "입력: 숫자(0~9), +, - 로만 된 길이 ≤50의 식(연속 연산자 없음, 숫자는 최대 5자리). 출력: 최솟값.",
      "analysis": [
        "값을 최소로 하려면 가능한 한 큰 수를 빼야 한다.",
        "- 뒤에 오는 +들을 모두 괄호로 묶어 먼저 더한 뒤 빼면 된다."
      ],
      "handSolve": [
        "식을 -로 나눈 뒤 각 조각 안에서 +를 먼저 계산한다.",
        "가장 앞 조각의 값은 더하고, 나머지 조각의 값은 모두 뺀다."
      ],
      "complexity": "O(L): 식 길이 L을 한 번씩 훑어 split 하고 더한다.",
      "pitfalls": [
        "split(\"+\")는 +가 정규식 특수문자라 오류가 난다. split(\"[+]\") 또는 split(\"\\\\+\")로 써야 한다.",
        "첫 번째 조각(i==0)만 더하고 나머지는 빼야 한다. 식이 -로 시작하지 않는다는 보장이 핵심이다.",
        "숫자가 0으로 시작해도 Integer.parseInt는 정상 처리한다."
      ]
    },
    "pseudo": [
      {
        "indent": 0,
        "text": "answer(정답 변수)"
      },
      {
        "indent": 0,
        "text": "들어온 데이터를 “-” 기호를 기준으로 split() 수행하기"
      },
      {
        "indent": 0,
        "text": "for(나눠진 데이터 개수만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "결과값 = mySum() 함수 수행하기"
      },
      {
        "indent": 1,
        "text": "if(가장 앞 데이터일 때) answer에 결과값 더하기"
      },
      {
        "indent": 1,
        "text": "else answer에 결과값 빼기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "answer 출력하기"
      },
      {
        "indent": 0,
        "text": "mySum() 함수 구현하기 {"
      },
      {
        "indent": 1,
        "text": "// 현재 String에 있는 수를 모두 더하는 함수"
      },
      {
        "indent": 1,
        "text": "현재 들어온 String값을 “+” 기호 기준으로 split() 수행하기"
      },
      {
        "indent": 1,
        "text": "for(나눠진 데이터 개수만큼 반복하기) {"
      },
      {
        "indent": 2,
        "text": "String 값을 Integer형으로 변환해 반환값에 더하기"
      },
      {
        "indent": 1,
        "text": "}"
      },
      {
        "indent": 1,
        "text": "전체 합 반환하기"
      },
      {
        "indent": 0,
        "text": "}"
      }
    ],
    "blocks": [
      {
        "from": 0,
        "to": 1,
        "code": "        String example = sc.nextLine();\n        String[] str = example.split(\"-\");"
      },
      {
        "from": 2,
        "to": 6,
        "code": "        for (int i = 0; i < str.length; i++) {\n            int temp = mySum(str[i]);\n            if (i == 0)\n                answer = answer + temp; // 제일 앞에 것만 더하기\n            else\n                answer = answer - temp; // 뒤는 더한 값들을 빼기\n        }"
      },
      {
        "from": 7,
        "to": 7,
        "code": "        System.out.println(answer);"
      },
      {
        "from": 8,
        "to": 15,
        "code": "    static int mySum(String a) { // 나눠진 그룹의 더하기 연산 수행 함수\n        int sum = 0;\n        String temp[] = a.split(\"[+]\");\n        for (int i = 0; i < temp.length; i++) {\n            sum += Integer.parseInt(temp[i]);\n        }\n        return sum;\n    }"
      }
    ],
    "code": [
      {
        "type": "code",
        "text": "import java.util.Scanner;\n\npublic class Min_Make {\n    static int answer = 0;\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String example = sc.nextLine();\n        String[] str = example.split(\"-\");\n"
      },
      {
        "type": "blank",
        "id": "b1",
        "indent": 8,
        "label": "첫 조각은 더하고 나머지는 빼기",
        "answer": "        for (int i = 0; i < str.length; i++) {\n            int temp = mySum(str[i]);\n            if (i == 0)\n                answer = answer + temp; // 제일 앞에 것만 더하기\n            else\n                answer = answer - temp; // 뒤는 더한 값들을 빼기\n        }",
        "checks": [
          {
            "re": "for\\(int\\w+=0;\\w+<str\\.length",
            "hint": "-로 나눠진 조각 전체를 순회해야 함"
          },
          {
            "re": "mySum\\(str\\[\\w+\\]\\)",
            "hint": "각 조각의 합을 mySum으로 구해야 함"
          },
          {
            "re": "\\w+==0|\\w+!=0|\\w+>0",
            "hint": "가장 앞 조각(인덱스 0)인지 구분해야 함"
          },
          {
            "re": "answer=answer\\+\\w+|answer\\+=\\w+",
            "hint": "가장 앞 조각의 합은 answer에 더해야 함"
          },
          {
            "re": "answer=answer-\\w+|answer-=\\w+",
            "hint": "나머지 조각의 합은 answer에서 빼야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n        System.out.println(answer);\n    }\n\n    static int mySum(String a) { // 나눠진 그룹의 더하기 연산 수행 함수\n"
      },
      {
        "type": "blank",
        "id": "b2",
        "indent": 8,
        "label": "+로 나눠 모두 더하기",
        "answer": "        int sum = 0;\n        String temp[] = a.split(\"[+]\");\n        for (int i = 0; i < temp.length; i++) {\n            sum += Integer.parseInt(temp[i]);\n        }",
        "checks": [
          {
            "re": "sum=0",
            "hint": "합을 담을 sum을 0으로 초기화해야 함"
          },
          {
            "re": "a\\.split\\(\"(\\[\\+\\]|\\\\\\\\\\+)\"\\)",
            "hint": "+ 기호로 split 해야 함(+는 정규식 특수문자이므로 이스케이프 필요)"
          },
          {
            "re": "for\\(",
            "hint": "나눠진 숫자 문자열을 모두 순회해야 함"
          },
          {
            "re": "Integer\\.parseInt\\(\\w+(\\[\\w+\\])?\\)",
            "hint": "문자열을 정수로 변환해야 함"
          },
          {
            "re": "sum\\+=Integer\\.parseInt|sum=sum\\+Integer\\.parseInt",
            "hint": "변환한 값을 sum에 더해야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n        return sum;\n    }\n}"
      }
    ],
    "tests": [
      {
        "in": "55-50+40\n",
        "out": "-35\n"
      },
      {
        "in": "00009-00009\n",
        "out": "0\n"
      },
      {
        "in": "10+20+30+40\n",
        "out": "100\n"
      },
      {
        "in": "5\n",
        "out": "5\n"
      }
    ]
  },
  {
    "id": "p049",
    "week": 13,
    "topic": "그래프 표현(BFS)",
    "no": "049",
    "title": "특정 거리의 도시 찾기",
    "className": "City_Search",
    "source": "prof",
    "summary": {
      "problem": "단방향 도로(거리 1)로 이어진 도시들에서, 출발 도시 X로부터 최단 거리가 정확히 K인 모든 도시 번호를 오름차순으로 출력한다.",
      "io": "입력: N(≤300,000), M(≤1,000,000), K, X와 도로 A→B M개. 출력: 해당 도시 번호를 한 줄에 하나씩, 없으면 -1.",
      "analysis": [
        "모든 도로 거리가 1이라 가중치 없는 인접 리스트로 표현할 수 있다.",
        "N과 M이 커도 BFS는 O(N+M)이라 시간 안에 풀린다."
      ],
      "handSolve": [
        "도시와 도로를 인접 리스트로 구현한다.",
        "BFS로 탐색하며 방문 배열에 최단 거리를 저장한다. 출발 도시는 0, 이후 도시는 이전 도시 값 + 1.",
        "탐색 후 방문 배열 값이 K인 도시를 모두 출력한다."
      ],
      "complexity": "O(N+M): BFS로 각 도시와 도로를 한 번씩 처리한다.",
      "pitfalls": [
        "visited를 -1로 초기화하고 시작점은 visited[X]++로 0을 만든다(-1은 미방문 표시, 0부터 거리).",
        "단방향 그래프이므로 A[S].add(E)만 한다. 양쪽에 넣으면 틀린다.",
        "answer가 비면 -1을 출력하고, 아니면 오름차순 정렬 후 한 줄에 하나씩 출력한다.",
        "N이 크므로 Scanner 대신 빠른 입력이 필요할 수 있다."
      ]
    },
    "pseudo": [
      {
        "indent": 0,
        "text": "N(노드 개수) M(에지 개수) K(목표 거리) X(시작점)"
      },
      {
        "indent": 0,
        "text": "answer(정답 리스트)"
      },
      {
        "indent": 0,
        "text": "for(N의 개수만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "A 인접 리스트의 각 ArrayList 초기화하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "for(M의 개수만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "A 인접 리스트에 그래프 데이터 저장하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "visited 배열 초기화하기"
      },
      {
        "indent": 0,
        "text": "BFS(X) 실행하기"
      },
      {
        "indent": 0,
        "text": "for(N의 개수만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "방문 거리가 K인 노드의 숫자를 정답 배열에 더하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "정답 배열 오름차순 정렬해 출력하기"
      },
      {
        "indent": 0,
        "text": "BFS {"
      },
      {
        "indent": 1,
        "text": "큐 자료구조에 출발 노드 더하기(add 연산)"
      },
      {
        "indent": 1,
        "text": "visited 배열에 현재 노드 방문 기록하기"
      },
      {
        "indent": 1,
        "text": "while(큐가 빌 때까지) {"
      },
      {
        "indent": 2,
        "text": "큐에서 노드 데이터를 가져오기(poll 연산)"
      },
      {
        "indent": 2,
        "text": "현재 노드의 연결 노드 중 방문하지 않은 노드라면"
      },
      {
        "indent": 2,
        "text": "큐에 데이터 삽입(add 연산)하고 visited 배열에 방문 거리 기록하기"
      },
      {
        "indent": 2,
        "text": "→ 이전 노드의 방문 노드 거리 + 1"
      },
      {
        "indent": 1,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "}"
      }
    ],
    "blocks": [
      {
        "from": 0,
        "to": 1,
        "code": "        N = scan.nextInt();        // 도시의 수\n        M = scan.nextInt();        // 도로의 수\n        K = scan.nextInt();        // 목표 거리\n        X = scan.nextInt();        // 시작 도시\n        A = new ArrayList[N + 1];\n        answer = new ArrayList<>();"
      },
      {
        "from": 2,
        "to": 4,
        "code": "        for (int i = 1; i <= N; i++) {\n            A[i] = new ArrayList<Integer>();\n        }"
      },
      {
        "from": 5,
        "to": 7,
        "code": "        for (int i = 0; i < M; i++) {\n            int S = scan.nextInt();\n            int E = scan.nextInt();\n            A[S].add(E);\n        }"
      },
      {
        "from": 8,
        "to": 9,
        "code": "        visited = new int[N + 1];  // 방문 배열 초기화\n        for (int i = 0; i <= N; i++) {\n            visited[i] = -1;\n        }\n        BFS(X);"
      },
      {
        "from": 10,
        "to": 12,
        "code": "        for (int i = 0; i <= N; i++) {\n            if (visited[i] == K) {\n                answer.add(i);\n            }\n        }"
      },
      {
        "from": 13,
        "to": 13,
        "code": "        if (answer.isEmpty()) {\n            System.out.println(\"-1\");\n        } else {\n            Collections.sort(answer);\n            for (int temp : answer) {\n                System.out.println(temp);\n            }\n        }"
      },
      {
        "from": 14,
        "to": 23,
        "code": "    private static void BFS(int node) {\n        Queue<Integer> queue = new LinkedList<Integer>();\n        queue.add(node);\n        visited[node]++;\n        while (!queue.isEmpty()) {\n            int now_node = queue.poll();\n            for (int i : A[now_node]) {\n                if (visited[i] == -1) {\n                    visited[i] = visited[now_node] + 1;\n                    queue.add(i);\n                }\n            }\n        }\n    }"
      }
    ],
    "code": [
      {
        "type": "code",
        "text": "import java.util.*;\n\npublic class City_Search {\n    static int visited[];\n    static ArrayList<Integer>[] A;\n    static int N, M, K, X;\n    static List<Integer> answer;\n\n    public static void main(String[] args) {\n        Scanner scan = new Scanner(System.in);\n        N = scan.nextInt();        // 도시의 수\n        M = scan.nextInt();        // 도로의 수\n        K = scan.nextInt();        // 목표 거리\n        X = scan.nextInt();        // 시작 도시\n        A = new ArrayList[N + 1];\n        answer = new ArrayList<>();\n"
      },
      {
        "type": "blank",
        "id": "b1",
        "indent": 8,
        "label": "인접 리스트 초기화와 단방향 도로 저장",
        "answer": "        for (int i = 1; i <= N; i++) {\n            A[i] = new ArrayList<Integer>();\n        }\n\n        for (int i = 0; i < M; i++) {\n            int S = scan.nextInt();\n            int E = scan.nextInt();\n            A[S].add(E);\n        }",
        "checks": [
          {
            "re": "for\\(int\\w+=[01];\\w+(<=N|<N\\+1)",
            "hint": "도시 수만큼 반복해 인접 리스트(ArrayList)를 초기화해야 함"
          },
          {
            "re": "A\\[\\w+\\]=newArrayList<(Integer)?>\\(\\)",
            "hint": "각 인접 리스트 칸에 새 ArrayList를 만들어 넣어야 함"
          },
          {
            "re": "for\\(int\\w+=0;\\w+<M",
            "hint": "도로 수 M만큼 반복해 입력을 읽어야 함"
          },
          {
            "re": "A\\[\\w+\\]\\.add\\(\\w+\\)",
            "hint": "읽은 도로를 인접 리스트에 저장해야 함(단방향이므로 한 방향만)"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n        visited = new int[N + 1];  // 방문 배열 초기화\n        for (int i = 0; i <= N; i++) {\n            visited[i] = -1;\n        }\n        BFS(X);\n"
      },
      {
        "type": "blank",
        "id": "b2",
        "indent": 8,
        "label": "거리가 K인 도시 모으기",
        "answer": "        for (int i = 0; i <= N; i++) {\n            if (visited[i] == K) {\n                answer.add(i);\n            }\n        }",
        "checks": [
          {
            "re": "for\\(int\\w+=[01];\\w+(<=N|<N\\+1)",
            "hint": "모든 도시를 순회해야 함"
          },
          {
            "re": "visited\\[\\w+\\]==K",
            "hint": "방문 거리가 K인 도시만 골라야 함"
          },
          {
            "re": "answer\\.add\\(\\w+\\)",
            "hint": "조건에 맞는 도시 번호를 answer에 추가해야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n        if (answer.isEmpty()) {\n            System.out.println(\"-1\");\n        } else {\n            Collections.sort(answer);\n            for (int temp : answer) {\n                System.out.println(temp);\n            }\n        }\n    }\n\n    // BFS 구현\n    private static void BFS(int node) {\n        Queue<Integer> queue = new LinkedList<Integer>();\n        queue.add(node);\n        visited[node]++;\n        while (!queue.isEmpty()) {\n            int now_node = queue.poll();\n            for (int i : A[now_node]) {\n"
      },
      {
        "type": "blank",
        "id": "b3",
        "indent": 16,
        "label": "미방문 도시에 거리 기록 후 큐에 삽입",
        "answer": "                if (visited[i] == -1) {\n                    visited[i] = visited[now_node] + 1;\n                    queue.add(i);\n                }",
        "checks": [
          {
            "re": "visited\\[\\w+\\]==-1",
            "hint": "방문하지 않은 도시(-1)인지 확인해야 함"
          },
          {
            "re": "visited\\[\\w+\\]=visited\\[now_node\\]\\+1",
            "hint": "이전 도시의 거리 + 1을 기록해야 함"
          },
          {
            "re": "queue\\.(add|offer)\\(\\w+\\)",
            "hint": "다음 도시를 큐에 넣어야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n            }\n        }\n    }\n}"
      }
    ],
    "tests": [
      {
        "in": "4 4 2 1\n1 2\n1 3\n2 3\n2 4\n",
        "out": "4\n"
      },
      {
        "in": "4 3 2 1\n1 2\n1 3\n1 4\n",
        "out": "-1\n"
      },
      {
        "in": "4 4 1 1\n1 2\n1 3\n2 3\n2 4\n",
        "out": "2\n3\n"
      },
      {
        "in": "3 2 0 2\n1 2\n2 3\n",
        "out": "2\n"
      }
    ]
  },
  {
    "id": "p053",
    "week": 13,
    "topic": "유니온 파인드",
    "no": "053",
    "title": "집합 표현하기",
    "className": "Set_Make",
    "source": "prof",
    "summary": {
      "problem": "처음에 {0}, {1}, ..., {n}이 각각 하나의 집합이다. 합집합 연산과 두 원소가 같은 집합인지 확인하는 연산을 처리한다.",
      "io": "입력: n(≤1,000,000), m(≤100,000), 연산 m개(0 a b: 합집합, 1 a b: 같은 집합인지 확인). 출력: 1 연산마다 YES 또는 NO.",
      "analysis": [
        "원소 수(1,000,000)와 질의 수(100,000)가 커서 빠른 방법이 필요하다.",
        "경로 압축이 필요한 전형적인 유니온 파인드 문제다."
      ],
      "handSolve": [
        "처음에는 각 노드의 대표 노드가 자기 자신이다.",
        "find로 대표 노드를 찾고, union은 두 노드의 대표 노드끼리 연결한다.",
        "질의 값이 0이면 union, 1이면 대표 노드가 같은지 확인해 결과를 출력한다."
      ],
      "complexity": "거의 O(1)(역 아커만 함수): 경로 압축 덕분에 질의당 상수에 가깝다. 전체 O(M α(N)).",
      "pitfalls": [
        "교수 코드는 \"yes\"/\"no\" 소문자로 출력하지만 문제는 YES/NO 대문자를 요구한다. 제출 시 대문자로 써야 한다.",
        "find에서 return parent[a] = find(parent[a]) 로 경로 압축을 해야 시간 초과를 피한다.",
        "union은 노드끼리가 아니라 find로 구한 대표 노드끼리 연결한다(a = find(a), b = find(b)).",
        "parent는 0부터 n까지(원소 0 포함)이므로 크기 N+1, 초기화도 0부터 한다."
      ]
    },
    "pseudo": [
      {
        "indent": 0,
        "text": "N(원소 개수) M(질의 개수)"
      },
      {
        "indent": 0,
        "text": "parent(대표 노드 저장 배열)"
      },
      {
        "indent": 0,
        "text": "for(N만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "대표 노드를 자기 자신으로 초기화하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "for(M만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "if(0이면) 집합 합치기 → union 연산"
      },
      {
        "indent": 1,
        "text": "else 같은 집합 원소인지 확인하고 결과값 출력하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "// union 연산"
      },
      {
        "indent": 0,
        "text": "union(a, b) {"
      },
      {
        "indent": 1,
        "text": "a와 b의 대표 노드 찾기"
      },
      {
        "indent": 1,
        "text": "두 원소의 대표 노드끼리 연결하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "// find 연산"
      },
      {
        "indent": 0,
        "text": "find(a) {"
      },
      {
        "indent": 1,
        "text": "a가 대표 노드이면 반환하기"
      },
      {
        "indent": 1,
        "text": "아니면 a의 대표 노드값을 find(parent[a]) 값으로 저장 → 재귀 함수 형태"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "// checkSame → 두 원소가 같은 집합인지 확인"
      },
      {
        "indent": 0,
        "text": "checkSame(a, b) {"
      },
      {
        "indent": 1,
        "text": "a와 b의 대표 노드 찾기"
      },
      {
        "indent": 1,
        "text": "두 대표 노드가 같으면 true"
      },
      {
        "indent": 1,
        "text": "아니면 false return"
      },
      {
        "indent": 0,
        "text": "}"
      }
    ],
    "blocks": [
      {
        "from": 0,
        "to": 1,
        "code": "        int N = sc.nextInt();\n        int M = sc.nextInt();\n        parent = new int[N + 1];"
      },
      {
        "from": 2,
        "to": 4,
        "code": "        // 대표 노드 자신으로 초기화\n        for (int i = 0; i <= N; i++) {\n            parent[i] = i;\n        }"
      },
      {
        "from": 5,
        "to": 8,
        "code": "        for (int i = 0; i < M; i++) {\n            int question = sc.nextInt();\n            int a = sc.nextInt();\n            int b = sc.nextInt();\n            // 집합 합치기\n            if (question == 0) {\n                union(a, b);\n            } else {\n                if (checkSame(a, b)) {\n                    System.out.println(\"yes\");\n                } else {\n                    System.out.println(\"no\");\n                }\n            }\n        }"
      },
      {
        "from": 9,
        "to": 13,
        "code": "    // union 연산: 바로 연결이 아닌 대표 노드끼리 연결하여 줌\n    public static void union(int a, int b) {\n        a = find(a);\n        b = find(b);\n        if (a != b) {\n            parent[b] = a;\n        }\n    }"
      },
      {
        "from": 14,
        "to": 18,
        "code": "    // find 연산\n    public static int find(int a) {\n        if (parent[a] == a)\n            return a;\n        else\n            return parent[a] = find(parent[a]);\n    }"
      },
      {
        "from": 19,
        "to": 24,
        "code": "    // 두 원소가 같은 집합인지 확인\n    public static boolean checkSame(int a, int b) {\n        a = find(a);\n        b = find(b);\n        if (a == b) {\n            return true;\n        }\n        return false;\n    }"
      }
    ],
    "code": [
      {
        "type": "code",
        "text": "import java.util.Scanner;\n\npublic class Set_Make {\n    public static int[] parent;\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int N = sc.nextInt();\n        int M = sc.nextInt();\n        parent = new int[N + 1];\n"
      },
      {
        "type": "blank",
        "id": "b1",
        "indent": 8,
        "label": "대표 노드를 자기 자신으로 초기화",
        "answer": "        // 대표 노드 자신으로 초기화\n        for (int i = 0; i <= N; i++) {\n            parent[i] = i;\n        }",
        "checks": [
          {
            "re": "for\\(int\\w+=[01];\\w+(<=N|<N\\+1)",
            "hint": "모든 원소(0~N)를 순회해야 함"
          },
          {
            "re": "parent\\[(\\w+)\\]=\\1",
            "hint": "각 원소의 대표 노드를 자기 자신으로 설정해야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n        for (int i = 0; i < M; i++) {\n            int question = sc.nextInt();\n            int a = sc.nextInt();\n            int b = sc.nextInt();\n"
      },
      {
        "type": "blank",
        "id": "b2",
        "indent": 12,
        "label": "질의 종류에 따라 union 또는 같은 집합 확인",
        "answer": "            // 집합 합치기\n            if (question == 0) {\n                union(a, b);\n            } else {\n                if (checkSame(a, b)) {\n                    System.out.println(\"yes\");\n                } else {\n                    System.out.println(\"no\");\n                }\n            }",
        "checks": [
          {
            "re": "question(==|!=)[01]|question[<>]",
            "hint": "질의 종류(question) 값으로 합집합/확인을 구분해야 함"
          },
          {
            "re": "union\\(a,b\\)",
            "hint": "합집합 질의면 union(a, b)를 호출해야 함"
          },
          {
            "re": "checkSame\\(a,b\\)",
            "hint": "확인 질의면 checkSame(a, b)로 같은 집합인지 확인해야 함"
          },
          {
            "re": "System\\.out\\.println",
            "hint": "확인 결과를 출력해야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n        }\n    }\n\n    // union 연산: 바로 연결이 아닌 대표 노드끼리 연결하여 줌\n    public static void union(int a, int b) {\n        a = find(a);\n        b = find(b);\n"
      },
      {
        "type": "blank",
        "id": "b3",
        "indent": 8,
        "label": "대표 노드가 다르면 연결",
        "answer": "        if (a != b) {\n            parent[b] = a;\n        }",
        "checks": [
          {
            "re": "a!=b",
            "hint": "두 대표 노드가 다를 때만 연결해야 함"
          },
          {
            "re": "parent\\[b\\]=a|parent\\[a\\]=b",
            "hint": "한쪽 대표 노드의 부모를 다른 쪽 대표 노드로 설정해야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n    }\n\n    // find 연산\n    public static int find(int a) {\n"
      },
      {
        "type": "blank",
        "id": "b4",
        "indent": 8,
        "label": "경로 압축 find",
        "answer": "        if (parent[a] == a)\n            return a;\n        else\n            return parent[a] = find(parent[a]);",
        "checks": [
          {
            "re": "parent\\[a\\]==a",
            "hint": "자기 자신이 부모(대표 노드)인지 확인해야 함"
          },
          {
            "re": "returna",
            "hint": "대표 노드면 자기 자신을 반환해야 함"
          },
          {
            "re": "parent\\[a\\]=find\\(parent\\[a\\]\\)",
            "hint": "재귀로 찾은 대표 노드를 parent[a]에 저장(경로 압축)해야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n    }\n\n    // 두 원소가 같은 집합인지 확인\n    public static boolean checkSame(int a, int b) {\n        a = find(a);\n        b = find(b);\n        if (a == b) {\n            return true;\n        }\n        return false;\n    }\n}"
      }
    ],
    "tests": [
      {
        "in": "7 8\n0 1 3\n1 1 7\n0 7 6\n1 7 1\n0 3 7\n0 4 2\n0 1 1\n1 1 1\n",
        "out": "no\nno\nyes\n"
      },
      {
        "in": "3 3\n1 1 2\n0 1 2\n1 2 1\n",
        "out": "no\nyes\n"
      },
      {
        "in": "1 1\n1 1 1\n",
        "out": "yes\n"
      }
    ]
  },
  {
    "id": "p056",
    "week": 13,
    "topic": "위상 정렬",
    "no": "056",
    "title": "줄 세우기",
    "className": "Line_Up",
    "source": "slide",
    "summary": {
      "problem": "N명의 학생 중 일부 쌍의 키 비교 결과(A가 B 앞)가 주어질 때 조건을 만족하는 줄 세우기 순서를 출력한다.",
      "io": "입력: N(≤32,000), M(≤100,000), 비교 결과 A B M개. 출력: 줄 세운 결과(답이 여러 개면 아무거나).",
      "analysis": [
        "학생을 노드, 키 비교 결과를 방향 에지로 보면 순서를 구하는 위상 정렬 문제다.",
        "답이 여러 개여도 된다는 조건이 위상 정렬의 성질과 같다."
      ],
      "handSolve": [
        "인접 리스트에 에지를 저장하고 진입 차수 배열을 갱신한다.",
        "진입 차수가 0인 노드를 큐에 넣는다.",
        "큐에서 노드를 꺼내 출력하고, 그 노드가 가리키는 노드의 진입 차수를 1씩 줄여 0이 되면 큐에 넣는다. 큐가 빌 때까지 반복한다."
      ],
      "complexity": "O(N+M): 각 노드와 에지를 한 번씩 처리한다.",
      "pitfalls": [
        "에지 입력 시 A.get(S).add(E)와 함께 indegree[E]++를 같이 해야 한다.",
        "진입 차수를 줄인 직후 0인지 확인해 큐에 넣는다. 처음 큐에 넣는 노드는 진입 차수 0인 것뿐이다.",
        "사이클이 있으면 위상 정렬이 불가능하다(이 문제는 사이클이 없다고 가정).",
        "노드 번호가 1부터이므로 반복은 1~N, 인접 리스트·진입 차수 배열은 크기 N+1이다."
      ]
    },
    "pseudo": [
      {
        "indent": 0,
        "text": "N(학생 수) M(비교 횟수) A(데이터 저장 인접 리스트)"
      },
      {
        "indent": 0,
        "text": "학생 수만큼 인접 리스트 초기화하기"
      },
      {
        "indent": 0,
        "text": "진입 차수 배열 초기화하기"
      },
      {
        "indent": 0,
        "text": "for(비교 횟수만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "인접 리스트 데이터 저장하기"
      },
      {
        "indent": 1,
        "text": "진입 차수 배열 초기 데이터 저장하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "// 위상 정렬 수행하기"
      },
      {
        "indent": 0,
        "text": "큐 생성하기"
      },
      {
        "indent": 0,
        "text": "for(학생 수) {"
      },
      {
        "indent": 1,
        "text": "진입 차수 배열의 값이 0인 학생(노드)을 큐에 삽입하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "while(큐가 빌 때까지) {"
      },
      {
        "indent": 1,
        "text": "현재 노드 = 큐에서 데이터 poll"
      },
      {
        "indent": 1,
        "text": "현재 노드값 출력하기"
      },
      {
        "indent": 1,
        "text": "for(현재 노드에서 갈 수 있는 노드의 개수) {"
      },
      {
        "indent": 2,
        "text": "타깃 노드 진입 차수 배열 –"
      },
      {
        "indent": 2,
        "text": "if(타깃 노드의 진입 차수가 0이면) {"
      },
      {
        "indent": 3,
        "text": "큐에 타깃 노드 추가하기"
      },
      {
        "indent": 2,
        "text": "}"
      },
      {
        "indent": 1,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "}"
      }
    ],
    "blocks": [
      {
        "from": 0,
        "to": 2,
        "code": "        int N = sc.nextInt();\n        int M = sc.nextInt();\n        ArrayList<ArrayList<Integer>> A = new ArrayList<>();\n        for (int i = 0; i <= N; i++) {\n            A.add(new ArrayList<>());\n        }\n        int[] indegree = new int[N + 1]; // 진입 차수 배열"
      },
      {
        "from": 3,
        "to": 6,
        "code": "        for (int i = 0; i < M; i++) {\n            int S = sc.nextInt();\n            int E = sc.nextInt();\n            A.get(S).add(E);\n            indegree[E]++; // 진입차수 배열 데이터 저장하기\n        }"
      },
      {
        "from": 7,
        "to": 11,
        "code": "        // 위상 정렬 수행\n        Queue<Integer> queue = new LinkedList<>();\n        for (int i = 1; i <= N; i++) {\n            if (indegree[i] == 0) {\n                queue.offer(i);\n            }\n        }"
      },
      {
        "from": 12,
        "to": 21,
        "code": "        while (!queue.isEmpty()) {\n            int now = queue.poll();\n            System.out.print(now + \" \");\n            for (int next : A.get(now)) {\n                indegree[next]--;\n                if (indegree[next] == 0) {\n                    queue.offer(next);\n                }\n            }\n        }"
      }
    ],
    "code": [
      {
        "type": "code",
        "text": "import java.util.ArrayList;\nimport java.util.LinkedList;\nimport java.util.Queue;\nimport java.util.Scanner;\n\npublic class Line_Up {\n    public static void main(String[] args) throws Exception {\n        Scanner sc = new Scanner(System.in);\n        int N = sc.nextInt();\n        int M = sc.nextInt();\n        ArrayList<ArrayList<Integer>> A = new ArrayList<>();\n        for (int i = 0; i <= N; i++) {\n            A.add(new ArrayList<>());\n        }\n        int[] indegree = new int[N + 1]; // 진입 차수 배열\n        for (int i = 0; i < M; i++) {\n            int S = sc.nextInt();\n            int E = sc.nextInt();\n            A.get(S).add(E);\n            indegree[E]++; // 진입차수 배열 데이터 저장하기\n        }\n        // 위상 정렬 수행\n        Queue<Integer> queue = new LinkedList<>();\n        for (int i = 1; i <= N; i++) {\n"
      },
      {
        "type": "blank",
        "id": "b1",
        "indent": 12,
        "label": "진입 차수 0인 노드를 큐에 삽입",
        "answer": "            if (indegree[i] == 0) {\n                queue.offer(i);\n            }",
        "checks": [
          {
            "re": "indegree\\[\\w+\\](==0|<1|<=0)",
            "hint": "진입 차수가 0인 노드인지 확인해야 함"
          },
          {
            "re": "queue\\.(add|offer)\\(\\w+\\)",
            "hint": "진입 차수가 0인 노드를 큐에 넣어야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n        }\n        while (!queue.isEmpty()) {\n"
      },
      {
        "type": "blank",
        "id": "b2",
        "indent": 12,
        "label": "노드 꺼내 출력하고 진입 차수 감소",
        "answer": "            int now = queue.poll();\n            System.out.print(now + \" \");\n            for (int next : A.get(now)) {\n                indegree[next]--;\n                if (indegree[next] == 0) {\n                    queue.offer(next);\n                }\n            }",
        "checks": [
          {
            "re": "=queue\\.(poll|remove)\\(\\)",
            "hint": "큐에서 노드를 꺼내야 함"
          },
          {
            "re": "System\\.out\\.print(ln)?\\(\\w+",
            "hint": "꺼낸 노드를 출력해야 함"
          },
          {
            "re": "A\\.get\\(\\w+\\)",
            "hint": "꺼낸 노드가 가리키는 노드 목록(인접 리스트)을 순회해야 함"
          },
          {
            "re": "indegree\\[\\w+\\](--|-=1)|--indegree\\[\\w+\\]|indegree\\[\\w+\\]=indegree\\[\\w+\\]-1",
            "hint": "가리키는 노드의 진입 차수를 1 줄여야 함"
          },
          {
            "re": "indegree\\[\\w+\\](==0|<1|<=0)",
            "hint": "진입 차수가 0이 된 노드인지 확인해야 함"
          },
          {
            "re": "queue\\.(add|offer)\\(\\w+\\)",
            "hint": "진입 차수가 0이 된 노드를 큐에 넣어야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n        }\n    }\n}"
      }
    ],
    "tests": [
      {
        "in": "3 2\n1 3\n2 3\n",
        "out": "1 2 3 "
      },
      {
        "in": "4 2\n4 2\n3 1\n",
        "out": "3 4 1 2 "
      },
      {
        "in": "3 0\n",
        "out": "1 2 3 "
      },
      {
        "in": "1 0\n",
        "out": "1 "
      }
    ]
  },
  {
    "id": "p067",
    "week": 14,
    "topic": "최소 신장 트리",
    "no": "067",
    "title": "최소 신장 트리 구하기",
    "className": "Min_Tree",
    "source": "slide",
    "summary": {
      "problem": "그래프의 모든 노드를 연결하는 부분 그래프 중 가중치 합이 최소인 최소 신장 트리의 가중치를 구한다.",
      "io": "입력: V(≤10,000), E(≤100,000), 에지 A B C (C는 음수 가능, |C|≤1,000,000). 출력: 최소 신장 트리의 가중치 합.",
      "analysis": [
        "최소 신장 트리를 구하는 가장 기본적인 문제다.",
        "크루스칼: 에지를 가중치 순으로 보며 사이클이 안 생기면 선택한다(유니온 파인드로 판별)."
      ],
      "handSolve": [
        "에지 리스트(우선순위 큐)에 에지를 저장하고 유니온 파인드용 부모 배열을 초기화한다.",
        "미사용 에지 중 가중치가 가장 작은 것을 꺼내, 사이클이 생기지 않으면(대표 노드가 다르면) 연결하고 가중치를 더한다.",
        "사용한 에지 수가 V-1이 될 때까지 반복한 뒤 합을 출력한다."
      ],
      "complexity": "O(E log E): 우선순위 큐 정렬이 지배적이고 유니온 파인드는 거의 O(1).",
      "pitfalls": [
        "사용한 에지 수가 N-1이 되면 종료한다(MST는 정점-1개의 간선). 큐가 비는 경우도 함께 막는다.",
        "compareTo에서 this.v - o.v는 오버플로 위험이 있으니 Integer.compare(this.v, o.v)를 쓴다.",
        "union 전에 find로 대표 노드를 비교해 사이클을 판별한다. 같으면 건너뛴다.",
        "가중치가 음수일 수 있으므로 합계 변수 초기화·타입에 주의한다."
      ]
    },
    "pseudo": [
      {
        "indent": 0,
        "text": "N(노드 수) M(에지 수)"
      },
      {
        "indent": 0,
        "text": "parent(대표 노드 저장 배열)"
      },
      {
        "indent": 0,
        "text": "queue(에지 정보를 저장할 우선순위 큐)"
      },
      {
        "indent": 0,
        "text": "for(M만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "queue에 에지 정보 저장하기"
      },
      {
        "indent": 1,
        "text": "// 우선순위 큐이므로 자동정렬"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "while(사용한 에지 수가 노드 -1이 될 때까지) {"
      },
      {
        "indent": 1,
        "text": "큐에서 에지 정보 가져오기"
      },
      {
        "indent": 1,
        "text": "에지시작점과 끝점의 부모 노드가 다르면 → 연결해도 사이클이 생기지 않으면"
      },
      {
        "indent": 1,
        "text": "union 연산 수행하기"
      },
      {
        "indent": 1,
        "text": "에지의 가중치를 정답 변수에 더하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "정답 변수 출력하기"
      },
      {
        "indent": 0,
        "text": "union(a, b) {"
      },
      {
        "indent": 1,
        "text": "// union 연산"
      },
      {
        "indent": 1,
        "text": "a, b의 대표 노드 찾기"
      },
      {
        "indent": 1,
        "text": "두 원소의 대표 노드끼리 연결하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "find(a) {"
      },
      {
        "indent": 1,
        "text": "// find 연산"
      },
      {
        "indent": 1,
        "text": "a가 대표 노드면 반환하기"
      },
      {
        "indent": 1,
        "text": "아니면 a의 대표 노드값을 find(parent[a]) 값으로 저장 → 재귀 함수 형태"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "pEdge implements Comparable {"
      },
      {
        "indent": 1,
        "text": "s(출발 노드), e(종료 노드), v(가중치)"
      },
      {
        "indent": 1,
        "text": "가중치가 오름차순 정렬되도록 compareTo() 함수 구현하기"
      },
      {
        "indent": 0,
        "text": "}"
      }
    ],
    "blocks": [
      {
        "from": 0,
        "to": 2,
        "code": "        int N = sc.nextInt(); // 노드(정점)의 수\n        int M = sc.nextInt(); // 간선의 수\n        queue = new PriorityQueue<>();\n        parent = new int[N + 1];\n        // 부모 배열 초기화 (1 ~ N까지)\n        for (int i = 1; i <= N; i++) {\n            parent[i] = i; // 처음에는 자기 자신이 대표 노드\n        }"
      },
      {
        "from": 3,
        "to": 6,
        "code": "        for (int i = 0; i < M; i++) {\n            // 간선 정보 입력 후 우선순위 큐에 저장 (자동으로 가중치 오름차순 정렬)\n            int s = sc.nextInt(); // 시작 정점\n            int e = sc.nextInt(); // 끝 정점\n            int v = sc.nextInt(); // 가중치\n            queue.add(new pEdge(s, e, v));\n        }"
      },
      {
        "from": 7,
        "to": 12,
        "code": "        int useEdge = 0; // 사용한 간선의 수\n        int result = 0;  // 최소 신장 트리의 총 가중치\n        // 사용한 간선 수가 (노드 수 - 1)이 될 때까지 반복\n        // (MST는 항상 정점-1개의 간선을 사용)\n        while (useEdge < N - 1 && !queue.isEmpty()) {\n            pEdge now = queue.poll(); // 가장 가중치가 작은 간선 꺼내기\n            // 두 정점의 대표 노드가 다르면 -> 사이클이 생기지 않음\n            if (find(now.s) != find(now.e)) {\n                union(now.s, now.e);\n                result += now.v;\n                useEdge++;\n            }\n        }"
      },
      {
        "from": 13,
        "to": 13,
        "code": "        System.out.println(result);"
      },
      {
        "from": 14,
        "to": 18,
        "code": "    // union 연산 : 두 원소가 속한 집합을 합치는 연산\n    public static void union(int a, int b) {\n        a = find(a);\n        b = find(b);\n        if (a != b) {\n            parent[b] = a;\n        }\n    }"
      },
      {
        "from": 19,
        "to": 23,
        "code": "    // find 연산 : a의 대표(루트) 노드를 찾는 연산 (경로 압축 적용)\n    public static int find(int a) {\n        if (a == parent[a]) {\n            return a;\n        } else {\n            return parent[a] = find(parent[a]);\n        }\n    }"
      },
      {
        "from": 24,
        "to": 27,
        "code": "// 간선 정보를 저장하기 위한 클래스\n// s: 시작 정점, e: 끝 정점, v: 가중치\nclass pEdge implements Comparable<pEdge> {\n    int s;\n    int e;\n    int v;\n\n    pEdge(int s, int e, int v) {\n        this.s = s;\n        this.e = e;\n        this.v = v;\n    }\n\n    // 가중치 오름차순이 되도록 정렬 기준 설정\n    @Override\n    public int compareTo(pEdge o) {\n        // this.v - o.v 는 오버플로우 가능성이 있어서 Integer.compare 권장\n        return Integer.compare(this.v, o.v);\n    }\n}"
      }
    ],
    "code": [
      {
        "type": "code",
        "text": "import java.util.PriorityQueue;\nimport java.util.Scanner;\n\npublic class Min_Tree {\n    static int[] parent; // 각 정점의 대표(부모) 노드\n    static PriorityQueue<pEdge> queue; // 간선들을 가중치 오름차순으로 저장하는 우선순위 큐\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int N = sc.nextInt(); // 노드(정점)의 수\n        int M = sc.nextInt(); // 간선의 수\n        queue = new PriorityQueue<>();\n        parent = new int[N + 1];\n        // 부모 배열 초기화 (1 ~ N까지)\n        for (int i = 1; i <= N; i++) {\n            parent[i] = i; // 처음에는 자기 자신이 대표 노드\n        }\n        for (int i = 0; i < M; i++) {\n            // 간선 정보 입력 후 우선순위 큐에 저장 (자동으로 가중치 오름차순 정렬)\n            int s = sc.nextInt(); // 시작 정점\n            int e = sc.nextInt(); // 끝 정점\n            int v = sc.nextInt(); // 가중치\n            queue.add(new pEdge(s, e, v));\n        }\n        int useEdge = 0; // 사용한 간선의 수\n        int result = 0;  // 최소 신장 트리의 총 가중치\n        // 사용한 간선 수가 (노드 수 - 1)이 될 때까지 반복\n        // (MST는 항상 정점-1개의 간선을 사용)\n        while (useEdge < N - 1 && !queue.isEmpty()) {\n            pEdge now = queue.poll(); // 가장 가중치가 작은 간선 꺼내기\n            // 두 정점의 대표 노드가 다르면 -> 사이클이 생기지 않음\n"
      },
      {
        "type": "blank",
        "id": "b1",
        "indent": 12,
        "label": "사이클이 없으면 간선 채택",
        "answer": "            if (find(now.s) != find(now.e)) {\n                union(now.s, now.e);\n                result += now.v;\n                useEdge++;\n            }",
        "checks": [
          {
            "re": "find\\(now\\.[se]\\)!=find\\(now\\.[se]\\)",
            "hint": "시작점과 끝점의 대표 노드가 다른지(사이클이 생기지 않는지) 확인해야 함"
          },
          {
            "re": "union\\(now\\.[se],now\\.[se]\\)",
            "hint": "두 노드를 union으로 연결해야 함"
          },
          {
            "re": "result\\+=now\\.v|result=result\\+now\\.v",
            "hint": "채택한 간선의 가중치를 result에 더해야 함"
          },
          {
            "re": "useEdge\\+\\+|\\+\\+useEdge|useEdge\\+=1|useEdge=useEdge\\+1",
            "hint": "사용한 간선 수를 1 늘려야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n        }\n        System.out.println(result);\n        sc.close();\n    }\n\n    // union 연산 : 두 원소가 속한 집합을 합치는 연산\n    public static void union(int a, int b) {\n"
      },
      {
        "type": "blank",
        "id": "b2",
        "indent": 8,
        "label": "대표 노드끼리 연결",
        "answer": "        a = find(a);\n        b = find(b);\n        if (a != b) {\n            parent[b] = a;\n        }",
        "checks": [
          {
            "re": "a=find\\(a\\)",
            "hint": "a의 대표 노드를 찾아야 함"
          },
          {
            "re": "b=find\\(b\\)",
            "hint": "b의 대표 노드를 찾아야 함"
          },
          {
            "re": "a!=b",
            "hint": "대표 노드가 다를 때만 연결해야 함"
          },
          {
            "re": "parent\\[b\\]=a|parent\\[a\\]=b",
            "hint": "한쪽 대표 노드의 부모를 다른 쪽으로 설정해야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n    }\n\n    // find 연산 : a의 대표(루트) 노드를 찾는 연산 (경로 압축 적용)\n    public static int find(int a) {\n"
      },
      {
        "type": "blank",
        "id": "b3",
        "indent": 8,
        "label": "경로 압축 find",
        "answer": "        if (a == parent[a]) {\n            return a;\n        } else {\n            return parent[a] = find(parent[a]);\n        }",
        "checks": [
          {
            "re": "a==parent\\[a\\]|parent\\[a\\]==a",
            "hint": "자기 자신이 대표 노드인지 확인해야 함"
          },
          {
            "re": "returna",
            "hint": "대표 노드면 자기 자신을 반환해야 함"
          },
          {
            "re": "parent\\[a\\]=find\\(parent\\[a\\]\\)",
            "hint": "재귀로 찾은 대표 노드를 parent[a]에 저장(경로 압축)해야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n    }\n}\n\n// 간선 정보를 저장하기 위한 클래스\n// s: 시작 정점, e: 끝 정점, v: 가중치\nclass pEdge implements Comparable<pEdge> {\n    int s;\n    int e;\n    int v;\n\n    pEdge(int s, int e, int v) {\n        this.s = s;\n        this.e = e;\n        this.v = v;\n    }\n\n    // 가중치 오름차순이 되도록 정렬 기준 설정\n    @Override\n    public int compareTo(pEdge o) {\n        // this.v - o.v 는 오버플로우 가능성이 있어서 Integer.compare 권장\n        return Integer.compare(this.v, o.v);\n    }\n}"
      }
    ],
    "tests": [
      {
        "in": "3 3\n1 2 1\n2 3 2\n1 3 3\n",
        "out": "3\n"
      },
      {
        "in": "4 5\n1 2 4\n1 3 1\n2 3 2\n3 4 5\n2 4 3\n",
        "out": "6\n"
      },
      {
        "in": "4 5\n1 2 1\n1 2 1\n2 3 1\n3 4 1\n1 4 1\n",
        "out": "3\n"
      },
      {
        "in": "1 0\n",
        "out": "0\n"
      }
    ]
  },
  {
    "id": "p077",
    "week": 14,
    "topic": "최소 공통 조상",
    "no": "077",
    "title": "최소 공통 조상 구하기 1",
    "className": "LCA_Search",
    "source": "slide",
    "summary": {
      "problem": "루트가 1번인 N개 노드 트리에서 M개의 노드 쌍마다 가장 가까운 공통 조상을 구한다.",
      "io": "입력: N(≤50,000), N-1개의 에지, M(≤10,000), 노드 쌍 M개. 출력: 각 쌍의 최소 공통 조상.",
      "analysis": [
        "질의 10,000개, 노드 50,000개로 데이터가 크지 않다.",
        "일반적인 방식(한 칸씩 부모로 올리기)의 LCA 알고리즘으로 충분하다."
      ],
      "handSolve": [
        "인접 리스트로 트리를 구현한다.",
        "BFS(또는 DFS)로 각 노드의 깊이와 부모를 구한다.",
        "더 깊은 노드를 같은 깊이가 될 때까지 부모로 올린다.",
        "두 노드를 동시에 부모로 올리다가 같아지는 노드가 최소 공통 조상이다."
      ],
      "complexity": "O(N + M·N): BFS 한 번 O(N), 질의마다 최악 깊이 N만큼 올라간다. 빠르게 하려면 2^k 점프(희소 배열)를 쓴다.",
      "pitfalls": [
        "먼저 깊이를 맞춘 뒤(깊은 쪽만 올리기), 그 다음에 두 노드를 동시에 올려야 한다.",
        "a의 depth가 b보다 작으면 swap 해서 항상 a가 더 깊게 만든다.",
        "BFS에서 level, now_size, count로 깊이를 계산한다: 꺼낸 노드 수 count가 현재 레벨 크기 now_size에 도달하면 count=0, now_size=queue.size(), level++.",
        "루트 depth는 0이고 level은 1부터 시작해 자식에게 depth[next] = level로 기록한다.",
        "부모 배열은 BFS에서 큐에 넣을 때 parent[next] = now_node 로 함께 저장한다."
      ]
    },
    "pseudo": [
      {
        "indent": 0,
        "text": "tree(인접 리스트 자료구조)"
      },
      {
        "indent": 0,
        "text": "N(수의 개수), M(질의 개수)"
      },
      {
        "indent": 0,
        "text": "depth(노드 깊이 배열) parent(노드 조상 배열)"
      },
      {
        "indent": 0,
        "text": "visited(방문 여부 저장 배열)"
      },
      {
        "indent": 0,
        "text": "for(N의 개수만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "tree 인접 리스트의 각 ArrayList 초기화"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "for(N-1의 개수만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "tree 인접 리스트에 그래프 데이터 저장하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "BFS(1)"
      },
      {
        "indent": 0,
        "text": "// BFS를 이용하여 depth와 부모 노드 구하기"
      },
      {
        "indent": 0,
        "text": "for(M의 개수만큼 반복하기) {"
      },
      {
        "indent": 1,
        "text": "a(1번 노드), b(2번 노드)"
      },
      {
        "indent": 1,
        "text": "executeLCA(a와 b의 LCA를 구하는 함수 호출 및 결과값 출력하기)"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "// LCA를 구하는 함수 구현하기"
      },
      {
        "indent": 0,
        "text": "executeLCA(1번 노드, 2번 노드) {"
      },
      {
        "indent": 1,
        "text": "1번 노드 depth가 2번 노드 depth보다 작으면 1번 노드와 2번 노드 swap"
      },
      {
        "indent": 1,
        "text": "두 노드의 depth를 동일하게 맞추기(깊이가 맞을 때까지 a를 부모 노드로 변경 반복하기)"
      },
      {
        "indent": 1,
        "text": "두 노드의 같은 조상이 나올 때까지 각 노드를 부모 노드로 변경하는 작업을 반복하기"
      },
      {
        "indent": 1,
        "text": "최소 공통 조상 반환하기"
      },
      {
        "indent": 0,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "//BFS 구현하기"
      },
      {
        "indent": 0,
        "text": "BFS{"
      },
      {
        "indent": 1,
        "text": "큐 자료구조에 출발 노드 삽입(add 연산)"
      },
      {
        "indent": 1,
        "text": "visited 배열에 현재 노드 방문 기록하기"
      },
      {
        "indent": 1,
        "text": "while(큐가 빌 때까지) {"
      },
      {
        "indent": 2,
        "text": "큐에서 노드 데이터를 가져오기(poll 연산)"
      },
      {
        "indent": 2,
        "text": "현재 노드의 연결 노드 중 방문하지 않은 노드로 반복하기 {"
      },
      {
        "indent": 3,
        "text": "큐에 데이터 삽입(add 연산)하고 visited 배열에 방문 기록하기"
      },
      {
        "indent": 3,
        "text": "parent 배열에 자신의 부모 노드 저장하기"
      },
      {
        "indent": 3,
        "text": "depth 배열에 현재 깊이 저장하기"
      },
      {
        "indent": 2,
        "text": "}"
      },
      {
        "indent": 2,
        "text": "if(이번 깊이에 해당하는 모든 노드를 방문했을 때) {"
      },
      {
        "indent": 3,
        "text": "현재 배열의 depth를 1개 증가"
      },
      {
        "indent": 2,
        "text": "}"
      },
      {
        "indent": 1,
        "text": "}"
      },
      {
        "indent": 0,
        "text": "}"
      }
    ],
    "blocks": [
      {
        "from": 0,
        "to": 3,
        "code": "    static ArrayList<Integer>[] tree;\n    static int[] depth;\n    static int[] parent;\n    static boolean[] visited;"
      },
      {
        "from": 4,
        "to": 6,
        "code": "        tree = new ArrayList[N + 1];\n        for (int i = 1; i <= N; i++) {\n            tree[i] = new ArrayList<Integer>();\n        }"
      },
      {
        "from": 7,
        "to": 9,
        "code": "        for (int i = 0; i < N - 1; i++) { // 인접 리스트에 그래프 데이터 저장\n            int s = sc.nextInt();\n            int e = sc.nextInt();\n            tree[s].add(e);\n            tree[e].add(s);\n        }"
      },
      {
        "from": 10,
        "to": 11,
        "code": "        depth = new int[N + 1];\n        parent = new int[N + 1];\n        visited = new boolean[N + 1];\n        BFS(1); // depth를 BFS를 통하여 구하기"
      },
      {
        "from": 12,
        "to": 15,
        "code": "        int M = sc.nextInt(); // 질의의 수\n        for (int i = 0; i < M; i++) { // 공통 조상을 구할 두 노드\n            int a = sc.nextInt();\n            int b = sc.nextInt();\n            int LCA = executeLCA(a, b);\n            System.out.println(LCA);\n        }"
      },
      {
        "from": 16,
        "to": 22,
        "code": "    static int executeLCA(int a, int b) {\n        if (depth[a] < depth[b]) {\n            int temp = a;\n            a = b;\n            b = temp;\n        }\n        while (depth[a] != depth[b]) {\n            a = parent[a];\n        }\n        while (a != b) {\n            a = parent[a];\n            b = parent[b];\n        }\n        return a;\n    }"
      },
      {
        "from": 23,
        "to": 38,
        "code": "    private static void BFS(int node) {\n        Queue<Integer> queue = new LinkedList<Integer>();\n        queue.add(node);\n        visited[node] = true;\n        int level = 1;\n        int now_size = 1;\n        int count = 0;\n        while (!queue.isEmpty()) {\n            int now_node = queue.poll();\n            for (int next : tree[now_node]) {\n                if (!visited[next]) {\n                    visited[next] = true;\n                    queue.add(next);\n                    parent[next] = now_node;\n                    depth[next] = level;\n                }\n            }\n            count++;\n            if (count == now_size) {\n                count = 0;\n                now_size = queue.size();\n                level++;\n            }\n        }\n    }"
      }
    ],
    "code": [
      {
        "type": "code",
        "text": "import java.util.*;\n\npublic class LCA_Search {\n    static ArrayList<Integer>[] tree;\n    static int[] depth;\n    static int[] parent;\n    static boolean[] visited;\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int N = sc.nextInt(); // 정점의 수\n        tree = new ArrayList[N + 1];\n        for (int i = 1; i <= N; i++) {\n            tree[i] = new ArrayList<Integer>();\n        }\n        for (int i = 0; i < N - 1; i++) { // 인접 리스트에 그래프 데이터 저장\n            int s = sc.nextInt();\n            int e = sc.nextInt();\n            tree[s].add(e);\n            tree[e].add(s);\n        }\n        depth = new int[N + 1];\n        parent = new int[N + 1];\n        visited = new boolean[N + 1];\n        BFS(1); // depth를 BFS를 통하여 구하기\n        int M = sc.nextInt(); // 질의의 수\n        for (int i = 0; i < M; i++) { // 공통 조상을 구할 두 노드\n            int a = sc.nextInt();\n            int b = sc.nextInt();\n            int LCA = executeLCA(a, b);\n            System.out.println(LCA);\n        }\n    }\n\n    static int executeLCA(int a, int b) {\n"
      },
      {
        "type": "blank",
        "id": "b1",
        "indent": 8,
        "label": "깊이 맞추기 후 동시에 올려 공통 조상 찾기",
        "answer": "        if (depth[a] < depth[b]) {\n            int temp = a;\n            a = b;\n            b = temp;\n        }\n        while (depth[a] != depth[b]) {\n            a = parent[a];\n        }\n        while (a != b) {\n            a = parent[a];\n            b = parent[b];\n        }",
        "checks": [
          {
            "re": "depth\\[a\\]<depth\\[b\\]",
            "hint": "a가 항상 더 깊도록 depth[a] < depth[b]이면 두 노드를 swap 해야 함"
          },
          {
            "re": "inttemp=a;a=b;b=temp",
            "hint": "임시 변수를 이용해 a와 b를 swap 해야 함"
          },
          {
            "re": "while\\(depth\\[a\\](!=|>)depth\\[b\\]\\)",
            "hint": "두 노드의 깊이가 같아질 때까지 반복해야 함"
          },
          {
            "re": "a=parent\\[a\\]",
            "hint": "깊은 노드 a를 부모 노드로 올려야 함"
          },
          {
            "re": "while\\(a!=b\\)",
            "hint": "두 노드가 같아질 때까지 반복해야 함"
          },
          {
            "re": "b=parent\\[b\\]",
            "hint": "깊이를 맞춘 뒤에는 b도 함께 부모로 올려야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n        return a;\n    }\n\n    // BFS 구현\n    private static void BFS(int node) {\n        Queue<Integer> queue = new LinkedList<Integer>();\n        queue.add(node);\n        visited[node] = true;\n        int level = 1;\n        int now_size = 1;\n        int count = 0;\n        while (!queue.isEmpty()) {\n            int now_node = queue.poll();\n            for (int next : tree[now_node]) {\n                if (!visited[next]) {\n"
      },
      {
        "type": "blank",
        "id": "b2",
        "indent": 20,
        "label": "자식 노드 방문 기록, 부모와 깊이 저장",
        "answer": "                    visited[next] = true;\n                    queue.add(next);\n                    parent[next] = now_node;\n                    depth[next] = level;",
        "checks": [
          {
            "re": "visited\\[next\\]=true",
            "hint": "자식 노드를 방문 처리해야 함"
          },
          {
            "re": "queue\\.(add|offer)\\(next\\)",
            "hint": "자식 노드를 큐에 넣어야 함"
          },
          {
            "re": "parent\\[next\\]=now_node",
            "hint": "자식 노드의 부모를 저장해야 함"
          },
          {
            "re": "depth\\[next\\]=level",
            "hint": "자식 노드의 깊이를 현재 level로 저장해야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n                }\n            }\n            count++;\n"
      },
      {
        "type": "blank",
        "id": "b3",
        "indent": 12,
        "label": "한 레벨을 다 처리하면 깊이 증가",
        "answer": "            if (count == now_size) {\n                count = 0;\n                now_size = queue.size();\n                level++;\n            }",
        "checks": [
          {
            "re": "count==now_size",
            "hint": "현재 레벨의 노드를 모두 처리했는지(count == now_size) 확인해야 함"
          },
          {
            "re": "count=0",
            "hint": "다음 레벨을 세기 위해 count를 0으로 초기화해야 함"
          },
          {
            "re": "now_size=queue\\.size\\(\\)",
            "hint": "다음 레벨의 노드 수를 큐 크기로 갱신해야 함"
          },
          {
            "re": "level\\+\\+|\\+\\+level|level\\+=1|level=level\\+1",
            "hint": "깊이(level)를 1 늘려야 함"
          }
        ]
      },
      {
        "type": "code",
        "text": "\n        }\n    }\n}"
      }
    ],
    "tests": [
      {
        "in": "15\n1 2\n1 3\n2 4\n3 7\n6 2\n3 8\n4 9\n2 5\n5 11\n7 13\n10 4\n11 15\n12 5\n14 7\n6\n6 11\n10 9\n2 6\n7 6\n8 13\n8 15\n",
        "out": "2\n4\n2\n1\n3\n1\n"
      },
      {
        "in": "5\n1 2\n2 3\n3 4\n4 5\n3\n5 3\n4 5\n1 5\n",
        "out": "3\n4\n1\n"
      },
      {
        "in": "1\n1\n1 1\n",
        "out": "1\n"
      }
    ]
  }
];
