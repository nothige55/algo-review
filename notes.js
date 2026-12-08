// 문항별 모범 코드 구간 해석 (SCHEMA.md 참고)
window.NOTES = {
  "p023": [
    {
      "code": "import java.io.*;\nimport java.util.*;\n",
      "note": ""
    },
    {
      "code": "public class Link_Count {\n    static ArrayList<Integer>[] A;\n    static boolean visited[];\n",
      "note": "`A`는 정점별 이웃 목록을 담는 인접 리스트, `visited`는 정점 방문 여부 배열이다. `main`과 `DFS`가 함께 쓰므로 `static`으로 둔다."
    },
    {
      "code": "    public static void main(String[] args) throws IOException {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        StringTokenizer st = new StringTokenizer(br.readLine());\n        int n = Integer.parseInt(st.nextToken());\n        int m = Integer.parseInt(st.nextToken());",
      "note": "`br`로 첫 줄을 읽어 토큰으로 쪼개 정점 수 `n`, 간선 수 `m`을 얻는다. 입력 예외 때문에 `main`에 `throws IOException`을 붙인다."
    },
    {
      "code": "        A = new ArrayList[n + 1];\n        visited = new boolean[n + 1];",
      "note": "`A`와 `visited`를 `n + 1` 크기로 만든다. 주의: 정점 번호가 1부터라서 크기가 `n`이면 `n`번 정점에서 범위 오류가 난다."
    },
    {
      "code": "        for (int i = 1; i < n + 1; i++) { // 인접 리스트 초기화\n            A[i] = new ArrayList<Integer>();\n        }",
      "note": "정점 1~n마다 빈 `ArrayList`를 넣어 인접 리스트를 초기화한다. 주의: 초기화하지 않으면 `A[s].add(e)`에서 `NullPointerException`이 난다."
    },
    {
      "code": "        for (int i = 0; i < m; i++) {\n            st = new StringTokenizer(br.readLine());\n            int s = Integer.parseInt(st.nextToken());\n            int e = Integer.parseInt(st.nextToken());\n            A[s].add(e); // 양 방향 간선이므로 양쪽으로 간선을 더 해준다\n            A[e].add(s);\n        }",
      "note": "간선 `m`개를 한 줄씩 읽어 두 끝점 `s`, `e`를 얻고, 무방향 그래프이므로 `A[s]`에 `e`, `A[e]`에 `s`를 모두 넣는다. 주의: 한쪽만 저장하면 연결 요소가 잘못 나뉜다."
    },
    {
      "code": "        int count = 0;\n        for (int i = 1; i < n + 1; i++) {\n            if (!visited[i]) { // 미 방문한 정점이 없을 때까지 반복\n                count++;\n                DFS(i);\n            }\n        }\n        System.out.println(count);\n    }\n",
      "note": "정점 1~n을 차례로 보며 아직 방문하지 않은 정점을 만나면 새 연결 요소의 시작이므로 `count++` 후 `DFS(i)`로 그 요소 전체를 방문 처리한다. 마지막에 연결 요소 개수 `count`를 출력한다."
    },
    {
      "code": "    static void DFS(int v) {\n        if (visited[v]) {\n            return;\n        }\n        visited[v] = true;",
      "note": "이미 방문한 정점이면 바로 `return`한다. 재귀 종료 조건으로 중복 방문과 무한 재귀를 막는다. 아니면 `v`를 방문 표시하는데, 이웃을 탐색하기 전에 먼저 해야 되돌아오는 간선을 타고 다시 들어오지 않는다."
    },
    {
      "code": "        for (int i : A[v]) {\n            if (visited[i] == false) { // 연결 정점 중 방문하지 않았던 정점만 탐색함\n                DFS(i);\n            }\n        }\n    }\n}",
      "note": "`v`의 이웃 `i` 중 방문하지 않은 정점만 `DFS(i)`로 재귀 호출한다. 방문 표시는 되돌리지 않는다(백트래킹과 다름)."
    }
  ],
  "p026": [
    {
      "code": "import java.util.Scanner;\n",
      "note": ""
    },
    {
      "code": "public class NandM {\n    static int N, M;\n    static boolean[] V; // 숫자 사용 여부 저장\n    static int[] S;     // 수열 정보 저장\n",
      "note": "`N`은 고를 수의 범위, `M`은 수열의 길이다. `V[i]`는 숫자 사용 여부, `S`는 지금까지 만든 수열을 담는다. 값은 0부터 시작하는 인덱스로 저장한다."
    },
    {
      "code": "    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        N = sc.nextInt();\n        M = sc.nextInt();\n        S = new int[N];\n        V = new boolean[N];",
      "note": "`N`, `M`을 읽고 `S`, `V`를 `N` 크기로 만든다. `M <= N`이므로 `S`가 길이 `M` 수열을 담기에 충분하다."
    },
    {
      "code": "        backtracking(0);\n    }\n",
      "note": "`backtracking(0)`으로 수열 길이 0에서 탐색을 시작한다."
    },
    {
      "code": "    private static void backtracking(int length) {\n        if (length == M) {  // 길이가 M인 수열이 만들어진 경우\n            printArray();\n            return;\n        }",
      "note": "`length`는 지금까지 채운 수의 개수다. `length == M`이면 수열이 완성된 것이므로 `printArray()`로 출력하고 `return`한다. 주의: `return`을 빼먹으면 길이를 넘어 계속 탐색한다."
    },
    {
      "code": "        for (int i = 0; i < N; i++) {\n            if (!V[i]) {\n                V[i] = true;    // 수 사용여부 저장\n                S[length] = i;  // 수열에 수 사용하기",
      "note": "모든 후보 `i`(0~N-1) 중 아직 쓰지 않은(`!V[i]`) 수만 고른다. 같은 수를 한 수열에서 두 번 못 쓰게 하는 조건이다. 고른 수는 `V[i] = true`로 사용 표시하고 `S[length] = i`로 수열의 `length`번째 자리에 넣는다."
    },
    {
      "code": "                backtracking(length + 1);\n                V[i] = false;   // 수 반납여부 저장\n            }\n        }\n    }\n",
      "note": "`length + 1`로 재귀 호출해 다음 자리를 채운 뒤, `V[i] = false`로 사용 표시를 되돌린다(백트래킹, 주석의 '수 반납'). 주의: 원상복구를 빼먹으면 다른 수열을 만들 때 그 수를 못 쓴다."
    },
    {
      "code": "    private static void printArray() {  // 수열 내용 출력\n        for (int i = 0; i < M; i++) {\n            System.out.print(S[i] + 1 + \" \");\n        }",
      "note": "`S[0]`부터 `S[M-1]`까지 출력한다. 인덱스를 실제 숫자로 바꾸려고 `+ 1`을 더한다. `S[i] + 1 + \" \"`는 왼쪽부터 계산하므로 먼저 숫자 덧셈이 되고 그다음 문자열이 붙는다."
    },
    {
      "code": "        System.out.println();\n    }\n}",
      "note": "한 수열을 다 출력한 뒤 `println()`으로 줄을 바꾼다."
    }
  ],
  "p029": [
    {
      "code": "import java.util.*;\n",
      "note": ""
    },
    {
      "code": "public class DFS_BFS {\n    static boolean visited[];\n    static ArrayList<Integer>[] A;\n",
      "note": "`visited`는 방문 여부 배열, `A`는 인접 리스트다. DFS와 BFS가 함께 쓰므로 `static`으로 둔다."
    },
    {
      "code": "    public static void main(String[] args) {\n        Scanner scan = new Scanner(System.in);\n        int N = scan.nextInt(); // 정점의 수\n        int M = scan.nextInt(); // 간선의 수\n        int Start = scan.nextInt(); // 시작점",
      "note": "정점 수 `N`, 간선 수 `M`, 시작 정점 `Start`를 읽는다."
    },
    {
      "code": "        A = new ArrayList[N + 1];\n        for (int i = 1; i <= N; i++) {\n            A[i] = new ArrayList<Integer>();\n        }",
      "note": "`A`를 `N + 1` 크기로 만들고 1~N 정점마다 빈 리스트로 초기화한다. 주의: 정점이 1번부터라 크기는 `N + 1`, 반복은 1부터 `N`까지다."
    },
    {
      "code": "        for (int i = 0; i < M; i++) {\n            int S = scan.nextInt();\n            int E = scan.nextInt();\n            A[S].add(E);\n            A[E].add(S);\n        }",
      "note": "간선 `S`-`E`를 읽어 무방향이므로 `A[S]`와 `A[E]` 양쪽에 저장한다."
    },
    {
      "code": "        // 방문할 수 있는 정점이 여러 개인 경우에는 번호가 작은 것을 먼저 방문하기 위해 정렬\n        for (int i = 1; i <= N; i++) {\n            Collections.sort(A[i]);\n        }",
      "note": "각 정점의 이웃 목록을 오름차순 정렬한다. 문제에서 번호가 작은 정점을 먼저 방문하라고 했으므로 필수다. 주의: 정렬을 빼면 방문 순서가 달라져 오답이 된다."
    },
    {
      "code": "        visited = new boolean[N + 1];  // 방문 배열 초기화\n        DFS(Start);\n        System.out.println();",
      "note": "`visited`를 새로 만들고 `DFS(Start)`를 호출한 뒤 `println()`으로 줄을 바꾼다."
    },
    {
      "code": "        visited = new boolean[N + 1];  // 방문 배열 초기화\n        BFS(Start);\n        System.out.println();\n    }\n",
      "note": "DFS가 `visited`를 채웠으므로 BFS를 위해 `visited`를 다시 새 배열로 초기화하고 `BFS(Start)`를 호출한다. 주의: 초기화를 빼면 BFS가 아무것도 방문하지 못한다."
    },
    {
      "code": "    // DFS 구현\n    public static void DFS(int node) {\n        System.out.print(node + \" \");\n        visited[node] = true;",
      "note": "현재 노드를 방문하는 즉시 출력하고 `visited[node] = true`로 표시한다."
    },
    {
      "code": "        for (int i : A[node]) {\n            if (!visited[i]) {\n                DFS(i);\n            }\n        }\n    }\n",
      "note": "이웃 `i` 중 방문하지 않은 노드만 `DFS(i)`로 재귀 호출해 깊이 우선으로 내려간다."
    },
    {
      "code": "    // BFS 구현\n    private static void BFS(int node) {\n        Queue<Integer> queue = new LinkedList<Integer>();\n        queue.add(node);\n        visited[node] = true;\n",
      "note": "큐를 만들어 시작 노드를 넣고 곧바로 방문 표시한다. BFS는 큐에 넣는 시점에 방문 표시를 한다."
    },
    {
      "code": "        while (!queue.isEmpty()) {\n            int now_node = queue.poll();\n            System.out.print(now_node + \" \");",
      "note": "큐가 빌 때까지 반복하며 맨 앞 노드 `now_node`를 꺼내(`poll`) 출력한다. 큐에서 나온 순서가 BFS 방문 순서다."
    },
    {
      "code": "            for (int i : A[now_node]) {\n                if (!visited[i]) {\n                    visited[i] = true;\n                    queue.add(i);\n                }\n            }\n        }\n    }\n}",
      "note": "`now_node`의 이웃 `i` 중 아직 방문하지 않은 것만 `visited[i] = true`로 표시한 뒤 큐에 넣는다. 주의: 큐에 넣을 때 표시해야 같은 노드가 큐에 중복으로 들어가지 않는다."
    }
  ],
  "p035": [
    {
      "code": "import java.util.Scanner;\n\npublic class Coin_Min {",
      "note": ""
    },
    {
      "code": "    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int N = sc.nextInt();\n        int K = sc.nextInt();\n        int[] A = new int[N];",
      "note": "`N`은 동전 종류 수, `K`는 만들어야 할 금액이고, `A`는 동전 가치를 담을 배열이다."
    },
    {
      "code": "        for (int i = 0; i < N; i++) {\n            A[i] = sc.nextInt();\n        }",
      "note": "동전 가치를 `A`에 읽는다. 문제 조건상 오름차순으로 주어진다고 가정한다."
    },
    {
      "code": "        int count = 0;\n        for (int i = N - 1; i >= 0; i--) {\n            if (A[i] <= K) {\n                count += (K / A[i]);\n                K = K % A[i];\n            }\n        }",
      "note": "`count`는 사용한 동전 개수의 합이다. 큰 동전부터 쓰는 그리디이므로 인덱스를 `N - 1`에서 0까지 내려가며, 현재 금액 `K` 이하인 동전(`A[i] <= K`)만 쓴다. `K / A[i]`개를 `count`에 더하고 `K % A[i]`로 남은 금액을 갱신한다. 주의: 오름차순 입력이라 뒤에서부터 돌아야 큰 동전이 먼저다."
    },
    {
      "code": "        System.out.println(count);\n    }\n}",
      "note": "사용한 동전 개수 `count`를 출력한다."
    }
  ],
  "p036": [
    {
      "code": "import java.util.PriorityQueue;\nimport java.util.Scanner;\n\npublic class Card_Sort {",
      "note": ""
    },
    {
      "code": "    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int N = sc.nextInt(); // 카드 묶음의 수 저장\n        PriorityQueue<Integer> pq = new PriorityQueue<>();",
      "note": "`N`은 카드 묶음의 수다. `pq`는 기본 정렬(오름차순)이라 가장 작은 값이 먼저 나오는 최소 힙이다."
    },
    {
      "code": "        for (int i = 0; i < N; i++) {\n            int data = sc.nextInt();\n            pq.add(data);\n        }",
      "note": "카드 묶음의 크기를 하나씩 읽어 `pq`에 넣는다."
    },
    {
      "code": "        int data1 = 0;\n        int data2 = 0;\n        int sum = 0;\n",
      "note": "`data1`, `data2`는 꺼낸 두 묶음, `sum`은 총 비교 횟수다."
    },
    {
      "code": "        while (pq.size() != 1) {\n            data1 = pq.remove();\n            data2 = pq.remove();",
      "note": "묶음이 하나(`pq.size() == 1`)가 될 때까지 반복하며 가장 작은 두 묶음을 꺼낸다. 작은 것끼리 먼저 합쳐야 총 비교 횟수가 최소가 되는 그리디다. 주의: 묶음이 하나뿐이면 루프를 돌지 않아 0이 출력된다."
    },
    {
      "code": "            sum += data1 + data2;\n            pq.add(data1 + data2);\n        }",
      "note": "두 묶음의 합을 `sum`에 더하고, 합친 묶음을 다시 `pq`에 넣는다. 주의: 합친 묶음을 도로 넣지 않으면 다음 단계에서 틀린 묶음을 합치게 된다."
    },
    {
      "code": "        System.out.println(sum);\n    }\n}",
      "note": "누적한 `sum`을 출력한다."
    }
  ],
  "p039": [
    {
      "code": "import java.util.Scanner;\n\npublic class Min_Make {\n    static int answer = 0;\n",
      "note": ""
    },
    {
      "code": "    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String example = sc.nextLine();\n        String[] str = example.split(\"-\");",
      "note": "식을 한 줄로 읽어 `-` 기준으로 나눈다. 첫 `-` 뒤에 오는 덧셈들을 괄호로 묶어 한꺼번에 빼야 값이 최소가 되므로, `-`로 나눈 각 그룹이 하나의 묶음이다."
    },
    {
      "code": "        for (int i = 0; i < str.length; i++) {\n            int temp = mySum(str[i]);\n            if (i == 0)\n                answer = answer + temp; // 제일 앞에 것만 더하기\n            else\n                answer = answer - temp; // 뒤는 더한 값들을 빼기\n        }",
      "note": "각 그룹 `str[i]`의 합을 `mySum`으로 구한다. 첫 그룹(`i == 0`)은 식의 맨 앞 항이라 부호가 양수이므로 더하고, 나머지 그룹은 모두 뺀다. 주의: 첫 그룹만 더하고 나머지는 전부 빼야 한다."
    },
    {
      "code": "        System.out.println(answer);\n    }\n",
      "note": "계산한 `answer`를 출력한다."
    },
    {
      "code": "    static int mySum(String a) { // 나눠진 그룹의 더하기 연산 수행 함수\n        int sum = 0;\n        String temp[] = a.split(\"[+]\");",
      "note": "그룹 문자열 `a`를 `+` 기준으로 나눈다. 주의: `split(\"+\")`는 정규식 오류가 나므로 `\"[+]\"`로 쓴다."
    },
    {
      "code": "        for (int i = 0; i < temp.length; i++) {\n            sum += Integer.parseInt(temp[i]);\n        }\n        return sum;\n    }\n}",
      "note": "나뉜 숫자 문자열을 `Integer.parseInt`로 바꿔 `sum`에 모두 더하고 반환한다."
    }
  ],
  "p049": [
    {
      "code": "import java.util.*;\n",
      "note": ""
    },
    {
      "code": "public class City_Search {\n    static int visited[];\n    static ArrayList<Integer>[] A;\n    static int N, M, K, X;\n    static List<Integer> answer;\n",
      "note": "`visited`는 시작 도시로부터의 최단 거리(-1은 미방문)이고 `A`는 인접 리스트다. `N`은 도시 수, `M`은 도로 수, `K`는 목표 거리, `X`는 시작 도시, `answer`는 거리가 `K`인 도시 목록이다."
    },
    {
      "code": "    public static void main(String[] args) {\n        Scanner scan = new Scanner(System.in);\n        N = scan.nextInt();        // 도시의 수\n        M = scan.nextInt();        // 도로의 수\n        K = scan.nextInt();        // 목표 거리\n        X = scan.nextInt();        // 시작 도시",
      "note": "`N`, `M`, `K`, `X`를 순서대로 읽는다."
    },
    {
      "code": "        A = new ArrayList[N + 1];\n        answer = new ArrayList<>();\n        for (int i = 1; i <= N; i++) {\n            A[i] = new ArrayList<Integer>();\n        }\n",
      "note": "`A`를 `N + 1` 크기로 만들고 결과 리스트 `answer`를 생성한 뒤, 도시 1~N마다 빈 리스트로 초기화한다."
    },
    {
      "code": "        for (int i = 0; i < M; i++) {\n            int S = scan.nextInt();\n            int E = scan.nextInt();\n            A[S].add(E);\n        }",
      "note": "도로 `S -> E`를 읽어 `A[S].add(E)`만 한다. 주의: 이 문제의 도로는 단방향이라 양쪽에 저장하면 안 된다."
    },
    {
      "code": "        visited = new int[N + 1];  // 방문 배열 초기화\n        for (int i = 0; i <= N; i++) {\n            visited[i] = -1;\n        }\n        BFS(X);",
      "note": "`visited`를 모두 -1로 채우고 시작 도시 `X`에서 `BFS`를 실행한다. -1이 '아직 방문하지 않음'이고, 방문하면 거리 값이 들어가므로 방문 배열과 거리 배열을 겸한다."
    },
    {
      "code": "        for (int i = 0; i <= N; i++) {\n            if (visited[i] == K) {\n                answer.add(i);\n            }\n        }",
      "note": "거리가 정확히 `K`인 도시를 `answer`에 모은다."
    },
    {
      "code": "        if (answer.isEmpty()) {\n            System.out.println(\"-1\");\n        } else {\n            Collections.sort(answer);\n            for (int temp : answer) {\n                System.out.println(temp);\n            }\n        }\n    }\n",
      "note": "`answer`가 비었으면 `-1`을 출력한다. 있으면 오름차순으로 정렬해 한 줄에 하나씩 출력한다. 주의: 도시 번호 오름차순 출력이 요구되므로 정렬이 필요하다."
    },
    {
      "code": "    // BFS 구현\n    private static void BFS(int node) {\n        Queue<Integer> queue = new LinkedList<Integer>();\n        queue.add(node);\n        visited[node]++;",
      "note": "큐를 만들어 시작 도시를 넣고 `visited[node]++`로 -1을 0으로 바꾼다. 시작 도시의 거리는 0이다."
    },
    {
      "code": "        while (!queue.isEmpty()) {\n            int now_node = queue.poll();",
      "note": "큐가 빌 때까지 도시 `now_node`를 꺼내 처리한다."
    },
    {
      "code": "            for (int i : A[now_node]) {\n                if (visited[i] == -1) {\n                    visited[i] = visited[now_node] + 1;\n                    queue.add(i);\n                }\n            }\n        }\n    }\n}",
      "note": "`now_node`에서 갈 수 있는 도시 `i` 중 아직 방문하지 않은(`visited[i] == -1`) 도시만 `visited[i] = visited[now_node] + 1`로 거리를 한 칸 늘려 저장하고 큐에 넣는다. BFS는 가까운 도시부터 방문하므로 처음 기록된 값이 최단 거리다."
    }
  ],
  "p053": [
    {
      "code": "import java.util.Scanner;\n",
      "note": ""
    },
    {
      "code": "public class Set_Make {\n    public static int[] parent;\n",
      "note": "`parent[x]`는 `x`가 속한 집합 쪽으로 향하는 부모 노드다. 루트가 그 집합의 대표 노드다."
    },
    {
      "code": "    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int N = sc.nextInt();\n        int M = sc.nextInt();",
      "note": "`N`은 원소 번호의 최댓값(0~N), `M`은 연산 개수다."
    },
    {
      "code": "        parent = new int[N + 1];\n        // 대표 노드 자신으로 초기화\n        for (int i = 0; i <= N; i++) {\n            parent[i] = i;\n        }",
      "note": "`parent`를 `N + 1` 크기로 만들고 모든 원소를 자기 자신을 대표로 초기화한다(`parent[i] = i`). 처음에는 모두 서로 다른 집합이다. 0번도 포함해 0~N을 초기화한다."
    },
    {
      "code": "        for (int i = 0; i < M; i++) {\n            int question = sc.nextInt();\n            int a = sc.nextInt();\n            int b = sc.nextInt();",
      "note": "연산 `M`개를 읽는다. `question`은 연산 종류(0이면 합치기, 1이면 확인), `a`, `b`는 대상 원소다."
    },
    {
      "code": "            // 집합 합치기\n            if (question == 0) {\n                union(a, b);\n            } else {\n                if (checkSame(a, b)) {\n                    System.out.println(\"yes\");\n                } else {\n                    System.out.println(\"no\");\n                }\n            }\n        }\n    }\n",
      "note": "`question == 0`이면 `union(a, b)`로 두 집합을 합치고, 아니면 `checkSame(a, b)`로 같은 집합인지 판정해 `yes` 또는 `no`를 출력한다."
    },
    {
      "code": "    // union 연산: 바로 연결이 아닌 대표 노드끼리 연결하여 줌\n    public static void union(int a, int b) {\n        a = find(a);\n        b = find(b);",
      "note": "`a`, `b` 각각의 대표 노드를 `find`로 구해 변수에 덮어쓴다. 주의: 원소 자체가 아니라 대표 노드끼리 합쳐야 한다."
    },
    {
      "code": "        if (a != b) {\n            parent[b] = a;\n        }\n    }\n",
      "note": "대표가 서로 다를 때만 `parent[b] = a`로 `b`의 집합을 `a`의 집합 아래에 붙인다. 같으면 이미 같은 집합이라 할 일이 없다."
    },
    {
      "code": "    // find 연산\n    public static int find(int a) {\n        if (parent[a] == a)\n            return a;",
      "note": "`parent[a] == a`이면 `a`가 대표 노드이므로 그대로 반환한다. 재귀의 종료 조건이다."
    },
    {
      "code": "        else\n            return parent[a] = find(parent[a]);\n    }\n",
      "note": "아니면 `find(parent[a])`로 대표 노드까지 올라간 뒤, 그 값을 `parent[a]`에 직접 저장하고 반환한다(경로 압축). 주의: 압축 없이 `return find(parent[a])`만 쓰면 체인이 길어져 느려진다."
    },
    {
      "code": "    // 두 원소가 같은 집합인지 확인\n    public static boolean checkSame(int a, int b) {\n        a = find(a);\n        b = find(b);",
      "note": "두 원소의 대표 노드를 각각 구한다."
    },
    {
      "code": "        if (a == b) {\n            return true;\n        }\n        return false;\n    }\n}",
      "note": "대표 노드가 같으면 같은 집합이므로 `true`, 다르면 `false`를 반환한다."
    }
  ],
  "p056": [
    {
      "code": "import java.util.ArrayList;\nimport java.util.LinkedList;\nimport java.util.Queue;\nimport java.util.Scanner;\n\npublic class Line_Up {",
      "note": ""
    },
    {
      "code": "    public static void main(String[] args) throws Exception {\n        Scanner sc = new Scanner(System.in);\n        int N = sc.nextInt();\n        int M = sc.nextInt();",
      "note": "`N`은 학생 수, `M`은 키 비교 정보의 수다."
    },
    {
      "code": "        ArrayList<ArrayList<Integer>> A = new ArrayList<>();\n        for (int i = 0; i <= N; i++) {\n            A.add(new ArrayList<>());\n        }",
      "note": "`A`는 `ArrayList<ArrayList<Integer>>` 형태의 인접 리스트다. 0~N 번호에 해당하는 빈 리스트 `N + 1`개를 만든다."
    },
    {
      "code": "        int[] indegree = new int[N + 1]; // 진입 차수 배열",
      "note": "`indegree`는 정점별 진입 차수(자기를 향한 간선의 수) 배열이다. `N + 1` 크기로 만든다."
    },
    {
      "code": "        for (int i = 0; i < M; i++) {\n            int S = sc.nextInt();\n            int E = sc.nextInt();\n            A.get(S).add(E);\n            indegree[E]++; // 진입차수 배열 데이터 저장하기\n        }",
      "note": "비교 정보 `S E`(S가 E 앞에 서야 함)를 `M`개 읽어 `A.get(S).add(E)`로 `S -> E`만 저장하고, `indegree[E]++`로 `E`의 진입 차수를 센다. 주의: 무방향처럼 양쪽에 저장하면 안 된다."
    },
    {
      "code": "        // 위상 정렬 수행\n        Queue<Integer> queue = new LinkedList<>();\n        for (int i = 1; i <= N; i++) {\n            if (indegree[i] == 0) {\n                queue.offer(i);\n            }\n        }",
      "note": "위상 정렬을 시작한다. 처리 대기 정점을 담을 큐를 만들고, 진입 차수가 0인 정점(앞에 서야 할 사람이 없는 정점)을 모두 큐에 넣고 시작한다."
    },
    {
      "code": "        while (!queue.isEmpty()) {\n            int now = queue.poll();\n            System.out.print(now + \" \");",
      "note": "큐가 빌 때까지 정점 `now`를 꺼내 출력한다. 이 출력 순서가 줄 세운 결과다."
    },
    {
      "code": "            for (int next : A.get(now)) {\n                indegree[next]--;\n                if (indegree[next] == 0) {\n                    queue.offer(next);\n                }\n            }\n        }\n    }\n}",
      "note": "`now`가 처리되었으므로 `now`가 가리키는 이웃 `next`의 진입 차수를 1 줄이고, 0이 되면 선행 조건이 모두 해결된 것이므로 큐에 넣는다. 주의: 감소 직후 0이 될 때만 넣어야 중복 삽입이 없다."
    }
  ],
  "p067": [
    {
      "code": "import java.util.PriorityQueue;\nimport java.util.Scanner;\n",
      "note": ""
    },
    {
      "code": "public class Min_Tree {\n    static int[] parent; // 각 정점의 대표(부모) 노드\n    static PriorityQueue<pEdge> queue; // 간선들을 가중치 오름차순으로 저장하는 우선순위 큐\n",
      "note": "`parent`는 union-find의 부모(대표) 배열, `queue`는 간선을 가중치 오름차순으로 꺼내기 위한 우선순위 큐(크루스칼 알고리즘)이다."
    },
    {
      "code": "    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int N = sc.nextInt(); // 노드(정점)의 수\n        int M = sc.nextInt(); // 간선의 수\n        queue = new PriorityQueue<>();\n        parent = new int[N + 1];",
      "note": "정점 수 `N`, 간선 수 `M`을 읽고, 우선순위 큐를 만들고 `parent`를 `N + 1` 크기로 만든다."
    },
    {
      "code": "        // 부모 배열 초기화 (1 ~ N까지)\n        for (int i = 1; i <= N; i++) {\n            parent[i] = i; // 처음에는 자기 자신이 대표 노드\n        }",
      "note": "정점 1~N을 자기 자신을 대표로 초기화한다. 처음엔 모든 정점이 별개의 집합이다."
    },
    {
      "code": "        for (int i = 0; i < M; i++) {\n            // 간선 정보 입력 후 우선순위 큐에 저장 (자동으로 가중치 오름차순 정렬)\n            int s = sc.nextInt(); // 시작 정점\n            int e = sc.nextInt(); // 끝 정점\n            int v = sc.nextInt(); // 가중치\n            queue.add(new pEdge(s, e, v));\n        }",
      "note": "간선 `M`개의 시작 정점 `s`, 끝 정점 `e`, 가중치 `v`를 읽어 `pEdge`로 만들어 큐에 넣는다. `compareTo` 기준에 따라 가중치가 작은 간선이 먼저 나오도록 자동 정렬된다."
    },
    {
      "code": "        int useEdge = 0; // 사용한 간선의 수\n        int result = 0;  // 최소 신장 트리의 총 가중치",
      "note": "`useEdge`는 지금까지 선택한 간선 수, `result`는 MST의 총 가중치다."
    },
    {
      "code": "        // 사용한 간선 수가 (노드 수 - 1)이 될 때까지 반복\n        // (MST는 항상 정점-1개의 간선을 사용)\n        while (useEdge < N - 1 && !queue.isEmpty()) {\n            pEdge now = queue.poll(); // 가장 가중치가 작은 간선 꺼내기\n            // 두 정점의 대표 노드가 다르면 -> 사이클이 생기지 않음\n            if (find(now.s) != find(now.e)) {\n                union(now.s, now.e);\n                result += now.v;\n                useEdge++;\n            }\n        }",
      "note": "선택한 간선이 `N - 1`개가 될 때까지 가장 가중치가 작은 간선을 꺼낸다(그리디). 신장 트리는 정점 수 - 1개의 간선으로 이루어지기 때문이다. `!queue.isEmpty()`는 그래프가 연결되지 않았을 때 빈 큐에서 꺼내는 오류를 막는다. 두 끝점의 대표 노드가 다르면 사이클이 생기지 않으므로 `union`으로 합치고 `result`에 가중치를 더하며 `useEdge++`한다. 주의: 대표가 같은데 쓰면 사이클이 되므로 건너뛰어야 한다."
    },
    {
      "code": "        System.out.println(result);\n        sc.close();\n    }\n",
      "note": "MST 간선 가중치 합 `result`를 출력한다."
    },
    {
      "code": "    // union 연산 : 두 원소가 속한 집합을 합치는 연산\n    public static void union(int a, int b) {\n        a = find(a);\n        b = find(b);",
      "note": "두 정점의 대표 노드를 `find`로 구한다."
    },
    {
      "code": "        if (a != b) {\n            parent[b] = a;\n        }\n    }\n",
      "note": "대표가 다르면 `parent[b] = a`로 한 집합을 다른 집합 아래에 붙인다."
    },
    {
      "code": "    // find 연산 : a의 대표(루트) 노드를 찾는 연산 (경로 압축 적용)\n    public static int find(int a) {\n        if (a == parent[a]) {\n            return a;",
      "note": "`a`가 자기 자신의 부모면 대표 노드이므로 반환한다. 재귀의 종료 조건이다."
    },
    {
      "code": "        } else {\n            return parent[a] = find(parent[a]);\n        }\n    }\n}\n",
      "note": "아니면 `parent[a] = find(parent[a])`로 대표 노드를 찾으면서 부모를 대표로 바로 바꾼다(경로 압축)."
    },
    {
      "code": "// 간선 정보를 저장하기 위한 클래스\n// s: 시작 정점, e: 끝 정점, v: 가중치\nclass pEdge implements Comparable<pEdge> {\n    int s;\n    int e;\n    int v;\n",
      "note": "`pEdge`는 간선 하나를 담는 클래스로 `s`(시작), `e`(끝), `v`(가중치) 필드를 둔다. `Comparable<pEdge>`를 구현해야 우선순위 큐에 넣을 수 있다."
    },
    {
      "code": "    pEdge(int s, int e, int v) {\n        this.s = s;\n        this.e = e;\n        this.v = v;\n    }\n",
      "note": ""
    },
    {
      "code": "    // 가중치 오름차순이 되도록 정렬 기준 설정\n    @Override\n    public int compareTo(pEdge o) {\n        // this.v - o.v 는 오버플로우 가능성이 있어서 Integer.compare 권장\n        return Integer.compare(this.v, o.v);\n    }\n}",
      "note": "가중치 오름차순이 되도록 `Integer.compare(this.v, o.v)`로 비교한다. 음수이면 `this`가 먼저 나온다. 주석대로 `this.v - o.v`는 오버플로가 날 수 있어 `Integer.compare`를 쓴다. 주의: 이 기준이 없으면 가중치 순으로 꺼낼 수 없고 `PriorityQueue`에서 오류가 난다."
    }
  ],
  "p077": [
    {
      "code": "import java.util.*;\n",
      "note": ""
    },
    {
      "code": "public class LCA_Search {\n    static ArrayList<Integer>[] tree;\n    static int[] depth;\n    static int[] parent;\n    static boolean[] visited;\n",
      "note": "`tree`는 인접 리스트, `depth`는 노드의 깊이, `parent`는 부모 노드, `visited`는 BFS 방문 배열이다."
    },
    {
      "code": "    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int N = sc.nextInt(); // 정점의 수",
      "note": "정점 수 `N`을 읽는다."
    },
    {
      "code": "        tree = new ArrayList[N + 1];\n        for (int i = 1; i <= N; i++) {\n            tree[i] = new ArrayList<Integer>();\n        }",
      "note": "`tree`를 `N + 1` 크기로 만들고 1~N 정점마다 빈 리스트를 넣는다."
    },
    {
      "code": "        for (int i = 0; i < N - 1; i++) { // 인접 리스트에 그래프 데이터 저장\n            int s = sc.nextInt();\n            int e = sc.nextInt();\n            tree[s].add(e);\n            tree[e].add(s);\n        }",
      "note": "트리의 간선은 정점 수 - 1개이므로 `N - 1`번 반복하며 두 끝점 `s`, `e`를 읽는다. 트리 간선은 방향이 없으므로 `tree[s]`, `tree[e]` 양쪽에 저장한다."
    },
    {
      "code": "        depth = new int[N + 1];\n        parent = new int[N + 1];\n        visited = new boolean[N + 1];\n        BFS(1); // depth를 BFS를 통하여 구하기",
      "note": "`depth`, `parent`, `visited`를 `N + 1` 크기로 만들고, 루트 1번에서 `BFS(1)`을 실행해 모든 노드의 깊이(`depth`)와 부모(`parent`)를 미리 구해 둔다."
    },
    {
      "code": "        int M = sc.nextInt(); // 질의의 수\n        for (int i = 0; i < M; i++) { // 공통 조상을 구할 두 노드\n            int a = sc.nextInt();\n            int b = sc.nextInt();\n            int LCA = executeLCA(a, b);\n            System.out.println(LCA);\n        }\n    }\n",
      "note": "질의 수 `M`을 읽고, 질의마다 공통 조상을 구할 두 노드 `a`, `b`를 읽어 `executeLCA(a, b)`로 구한 최소 공통 조상을 출력한다."
    },
    {
      "code": "    static int executeLCA(int a, int b) {\n        if (depth[a] < depth[b]) {\n            int temp = a;\n            a = b;\n            b = temp;\n        }",
      "note": "`depth[a] < depth[b]`이면 `a`와 `b`를 교환해 항상 `a`가 더 깊거나 같게 만든다. 다음 단계에서 깊은 쪽만 올리면 되도록 정리하는 것이다."
    },
    {
      "code": "        while (depth[a] != depth[b]) {\n            a = parent[a];\n        }",
      "note": "깊이가 다르면 `a`를 `parent[a]`로 한 칸씩 올려 두 노드의 깊이를 맞춘다. 주의: 깊이를 먼저 맞추지 않으면 같이 올릴 때 서로 엇갈린다."
    },
    {
      "code": "        while (a != b) {\n            a = parent[a];\n            b = parent[b];\n        }\n        return a;\n    }\n",
      "note": "깊이가 같은 상태에서 `a != b`인 동안 두 노드를 함께 부모로 올린다. 처음으로 같아지는 지점이 최소 공통 조상이므로 `a`를 반환한다."
    },
    {
      "code": "    // BFS 구현\n    private static void BFS(int node) {\n        Queue<Integer> queue = new LinkedList<Integer>();\n        queue.add(node);\n        visited[node] = true;",
      "note": "큐를 만들어 루트를 넣고 방문 표시한다."
    },
    {
      "code": "        int level = 1;\n        int now_size = 1;\n        int count = 0;",
      "note": "`level`은 지금 큐에 넣을 자식이 가질 깊이(루트의 자식은 1), `now_size`는 현재 레벨의 노드 수(처음 1), `count`는 현재 레벨에서 처리한 노드 수다. 레벨 단위로 깊이를 매기기 위한 변수다."
    },
    {
      "code": "        while (!queue.isEmpty()) {\n            int now_node = queue.poll();\n            for (int next : tree[now_node]) {\n                if (!visited[next]) {\n                    visited[next] = true;\n                    queue.add(next);\n                    parent[next] = now_node;\n                    depth[next] = level;\n                }\n            }",
      "note": "큐가 빌 때까지 노드 `now_node`를 꺼내, 방문하지 않은 이웃 `next`(트리에서는 곧 자식)를 방문 표시하고 큐에 넣는다. `parent[next] = now_node`로 부모를, `depth[next] = level`로 깊이를 기록한다."
    },
    {
      "code": "            count++;\n            if (count == now_size) {\n                count = 0;\n                now_size = queue.size();\n                level++;\n            }\n        }\n    }\n}",
      "note": "`count++`로 한 노드를 처리했음을 센다. `count == now_size`이면 현재 레벨을 다 처리한 것이므로 `count`를 0으로 되돌리고, `now_size`를 다음 레벨의 노드 수(`queue.size()`)로 갱신한 뒤 `level++`로 깊이를 한 단계 올린다."
    }
  ]
};
