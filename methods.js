window.METHODS = [
  // ===== 입력 =====
  {
    id: "scanner", cat: "입력", name: "Scanner (nextInt, nextLine)",
    sig: "Scanner(InputStream) · int nextInt() · String nextLine()",
    desc: "표준 입력에서 값을 읽는다. nextInt()는 공백/줄바꿈 앞까지 정수 하나를 읽고, nextLine()은 한 줄 전체를 읽는다. 입력이 많으면 BufferedReader보다 느리다.",
    example: "Scanner sc = new Scanner(System.in);\nint N = sc.nextInt();\nint K = sc.nextInt();",
    usedIn: ["p035", "p023", "p029"],
    quiz: [
      { type: "write", q: "표준 입력을 읽는 Scanner 객체 sc 생성", answers: ["Scanner sc = new Scanner(System.in)"] },
      { type: "write", q: "Scanner sc 로 정수 하나를 읽어 N 에 저장 (int N 선언 포함)", answers: ["int N = sc.nextInt()"] },
      { type: "write", q: "Scanner sc 로 한 줄 전체를 문자열로 읽기", answers: ["sc.nextLine()"] }
    ]
  },
  {
    id: "bufferedreader", cat: "입력", name: "BufferedReader + InputStreamReader (readLine)",
    sig: "BufferedReader(new InputStreamReader(System.in)) · String readLine()",
    desc: "빠른 입력. readLine()은 한 줄을 문자열로 돌려주므로 숫자는 직접 파싱해야 한다. IOException 처리를 위해 main에 throws IOException이 필요하다.",
    example: "BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\nString line = br.readLine();",
    usedIn: ["p023", "p029", "p049", "p053"],
    quiz: [
      { type: "write", q: "표준 입력을 읽는 BufferedReader br 생성 (한 줄로)", answers: ["BufferedReader br = new BufferedReader(new InputStreamReader(System.in))"] },
      { type: "write", q: "BufferedReader br 에서 한 줄 읽기", answers: ["br.readLine()"] }
    ]
  },
  {
    id: "stringtokenizer", cat: "입력", name: "StringTokenizer (nextToken)",
    sig: "StringTokenizer(String) · String nextToken()",
    desc: "문자열을 공백(기본 구분자) 기준으로 잘라 토큰으로 꺼낸다. BufferedReader로 읽은 한 줄을 나눌 때 쓴다.",
    example: "StringTokenizer st = new StringTokenizer(br.readLine());\nint n = Integer.parseInt(st.nextToken());\nint m = Integer.parseInt(st.nextToken());",
    usedIn: ["p023", "p029", "p049", "p053"],
    quiz: [
      { type: "write", q: "br.readLine() 결과를 쪼개는 StringTokenizer st 생성", answers: ["StringTokenizer st = new StringTokenizer(br.readLine())"] },
      { type: "write", q: "StringTokenizer st 에서 다음 토큰(문자열) 꺼내기", answers: ["st.nextToken()"] },
      { type: "write", q: "st 의 다음 토큰을 int 로 바꿔 N 에 저장 (int N 선언 포함)", answers: ["int N = Integer.parseInt(st.nextToken())"] }
    ]
  },
  {
    id: "parse", cat: "입력", name: "Integer.parseInt / Long.parseLong",
    sig: "static int Integer.parseInt(String) · static long Long.parseLong(String)",
    desc: "문자열을 정수로 바꾼다. 값이 int 범위를 넘을 수 있으면 Long.parseLong을 쓴다.",
    example: "int a = Integer.parseInt(\"12\");\nlong b = Long.parseLong(\"3000000000\");",
    usedIn: ["p023", "p039", "p049"],
    quiz: [
      { type: "write", q: "문자열 s 를 int 로 변환", answers: ["Integer.parseInt(s)"] },
      { type: "write", q: "문자열 s 를 long 으로 변환", answers: ["Long.parseLong(s)"] },
      { type: "output", q: "System.out.println(Integer.parseInt(\"12\") + 3);", answers: ["15"] }
    ]
  },

  // ===== ArrayList =====
  {
    id: "adj-array-decl", cat: "ArrayList", name: "ArrayList 배열 선언 (인접 리스트)",
    sig: "ArrayList<Integer>[] A = new ArrayList[N + 1];",
    desc: "정점 번호가 1~N이면 크기 N+1로 만든다. 배열 칸은 처음엔 null이므로 반드시 각 칸을 new ArrayList<>()로 초기화해야 한다. 제네릭 배열 생성은 불가하므로 오른쪽엔 <Integer>를 쓰지 않는다.",
    example: "ArrayList<Integer>[] A = new ArrayList[N + 1];\nfor (int i = 1; i <= N; i++) {\n    A[i] = new ArrayList<>();\n}",
    usedIn: ["p023", "p029", "p049", "p056"],
    quiz: [
      { type: "write", q: "정점 1~N 용 인접 리스트 배열 A 선언 (한 줄)", answers: ["ArrayList<Integer>[] A = new ArrayList[N+1]"] },
      { type: "write", q: "A[i] 를 빈 ArrayList 로 초기화", answers: ["A[i] = new ArrayList<>()", "A[i] = new ArrayList<Integer>()"] },
      { type: "output", q: "ArrayList<Integer>[] A = new ArrayList[3];\nSystem.out.println(A[1]);", answers: ["null"] }
    ]
  },
  {
    id: "arraylist-basic", cat: "ArrayList", name: "add / get / size / isEmpty",
    sig: "boolean add(E) · E get(int) · int size() · boolean isEmpty()",
    desc: "add는 끝에 추가, get(i)는 i번째(0부터) 원소, size()는 원소 개수, isEmpty()는 비었는지 확인한다. 배열의 length와 달리 size()는 메서드다.",
    example: "ArrayList<Integer> a = new ArrayList<>();\na.add(5);\na.add(7);\nint x = a.get(1);\nint n = a.size();",
    usedIn: ["p023", "p029", "p049", "p056", "p067"],
    quiz: [
      { type: "write", q: "리스트 a 의 원소 개수", answers: ["a.size()"] },
      { type: "write", q: "리스트 a 의 맨 뒤에 x 추가", answers: ["a.add(x)"] },
      { type: "write", q: "리스트 a 가 비었는지 검사", answers: ["a.isEmpty()"] },
      { type: "output", q: "ArrayList<Integer> a = new ArrayList<>();\na.add(5);\na.add(7);\na.add(1);\nSystem.out.println(a.get(1) + \" \" + a.size());", answers: ["7 3"] }
    ]
  },
  {
    id: "nested-arraylist", cat: "ArrayList", name: "ArrayList<ArrayList<Integer>> + A.get(S).add(E)",
    sig: "ArrayList<ArrayList<Integer>> A · A.get(S).add(E)",
    desc: "리스트의 리스트로 인접 리스트를 만든다. A.get(S)가 S번 정점의 리스트이므로 거기에 add(E)로 간선을 추가한다. 쓰기 전에 N+1번 add(new ArrayList<>())로 칸을 만들어 둬야 한다.",
    example: "ArrayList<ArrayList<Integer>> A = new ArrayList<>();\nfor (int i = 0; i <= N; i++) {\n    A.add(new ArrayList<>());\n}\nA.get(S).add(E);",
    usedIn: ["p023", "p029"],
    quiz: [
      { type: "write", q: "리스트의 리스트 A 에서 S번 리스트에 E 를 추가", answers: ["A.get(S).add(E)"] },
      { type: "write", q: "리스트의 리스트 A 에 빈 리스트 하나 추가", answers: ["A.add(new ArrayList<>())", "A.add(new ArrayList<Integer>())"] }
    ]
  },
  {
    id: "foreach", cat: "ArrayList", name: "향상된 for (for-each)",
    sig: "for (int x : A[v]) { ... }",
    desc: "리스트/배열의 원소를 처음부터 끝까지 하나씩 x에 받는다. 인접한 정점을 모두 방문할 때 쓴다. 순회 중 리스트를 수정하면 예외가 난다.",
    example: "for (int next : A[v]) {\n    if (!visited[next]) {\n        dfs(next);\n    }\n}",
    usedIn: ["p023", "p029", "p049", "p056"],
    quiz: [
      { type: "write", q: "A[v] 의 모든 원소를 int next 로 순회하는 for 머리 (중괄호 제외)", answers: ["for (int next : A[v])"] },
      { type: "output", q: "int[] a = {1, 2, 3};\nint s = 0;\nfor (int x : a) {\n    s += x * 2;\n}\nSystem.out.println(s);", answers: ["12"] }
    ]
  },
  {
    id: "collections-sort", cat: "정렬", name: "Collections.sort(list)",
    sig: "static <T extends Comparable> void Collections.sort(List<T>)",
    desc: "리스트를 오름차순으로 정렬한다(제자리). 리스트용이며 배열은 Arrays.sort를 쓴다.",
    example: "ArrayList<Integer> a = new ArrayList<>();\na.add(3); a.add(1); a.add(2);\nCollections.sort(a);",
    usedIn: ["p049"],
    quiz: [
      { type: "write", q: "ArrayList a 를 오름차순 정렬", answers: ["Collections.sort(a)"] },
      { type: "output", q: "ArrayList<Integer> a = new ArrayList<>();\na.add(3);\na.add(1);\na.add(2);\nCollections.sort(a);\nSystem.out.println(a);", answers: ["[1, 2, 3]"] }
    ]
  },
  {
    id: "arrays-sort", cat: "정렬", name: "Arrays.sort(배열) / Arrays.sort(배열, Comparator)",
    sig: "static void Arrays.sort(T[], Comparator<? super T>)",
    desc: "배열 정렬. Comparator를 주려면 int[]가 아니라 Integer[]나 객체 배열이어야 한다. 익명 클래스로 compare(a, b)를 구현하며, 음수면 a가 앞, 양수면 b가 앞이다.",
    example: "Arrays.sort(arr, new Comparator<int[]>() {\n    @Override\n    public int compare(int[] a, int[] b) {\n        return a[1] - b[1];\n    }\n});",
    usedIn: ["p036", "p067"],
    quiz: [
      { type: "write", q: "배열 arr 를 기본 순서(오름차순)로 정렬", answers: ["Arrays.sort(arr)"] },
      { type: "write", q: "Comparator<int[]> 의 compare 메서드 선언 머리 (매개변수 a, b, 중괄호 제외)", answers: ["public int compare(int[] a, int[] b)"] },
      { type: "output", q: "Integer[] arr = {3, 1, 2};\nArrays.sort(arr, new Comparator<Integer>() {\n    public int compare(Integer a, Integer b) {\n        return b - a;\n    }\n});\nSystem.out.println(arr[0]);", answers: ["3"] }
    ]
  },
  {
    id: "comparable", cat: "정렬", name: "Comparable.compareTo / Integer.compare",
    sig: "int compareTo(T o) · static int Integer.compare(int x, int y)",
    desc: "클래스가 Comparable<T>를 구현하고 compareTo(o)를 정의하면 PriorityQueue/정렬에서 그 기준을 쓴다. 음수면 this가 작다(앞). Integer.compare(x, y)는 x<y면 -1, 같으면 0, x>y면 1이며 뺄셈보다 오버플로 위험이 없다.",
    example: "static class Edge implements Comparable<Edge> {\n    int to, cost;\n    @Override\n    public int compareTo(Edge o) {\n        return Integer.compare(this.cost, o.cost);\n    }\n}",
    usedIn: ["p067"],
    quiz: [
      { type: "write", q: "x 와 y 를 int 로 비교 (음수/0/양수 반환)", answers: ["Integer.compare(x, y)"] },
      { type: "write", q: "Edge 클래스 compareTo 구현 머리 (매개변수 이름 o, 중괄호 제외)", answers: ["public int compareTo(Edge o)"] },
      { type: "output", q: "System.out.println(Integer.compare(3, 5) + \" \" + Integer.compare(5, 5) + \" \" + Integer.compare(9, 5));", answers: ["-1 0 1"] }
    ]
  },

  // ===== Queue =====
  {
    id: "queue", cat: "Queue", name: "Queue<Integer> q = new LinkedList<>() : add/offer, poll, isEmpty, size",
    sig: "boolean add(E)/offer(E) · E poll() · boolean isEmpty() · int size()",
    desc: "BFS에서 쓰는 FIFO 큐. 먼저 넣은 것이 먼저 나온다. add/offer는 뒤에 추가, poll은 앞에서 꺼내며 삭제(비었으면 null), isEmpty로 비었는지, size로 개수를 본다. 선언은 Queue 인터페이스, 생성은 LinkedList.",
    example: "Queue<Integer> q = new LinkedList<>();\nq.add(start);\nwhile (!q.isEmpty()) {\n    int now = q.poll();\n    // ...\n}",
    usedIn: ["p029", "p049", "p056"],
    quiz: [
      { type: "write", q: "정수 큐 q 선언 및 생성 (LinkedList 사용, 한 줄)", answers: ["Queue<Integer> q = new LinkedList<>()", "Queue<Integer> q = new LinkedList<Integer>()"] },
      { type: "write", q: "큐 q 의 맨 앞 원소를 꺼내며 삭제하고 int now 에 저장", answers: ["int now = q.poll()"] },
      { type: "write", q: "큐 q 가 빌 때까지 반복하는 while 머리 (중괄호 제외)", answers: ["while (!q.isEmpty())", "while (q.size() > 0)", "while (q.size() != 0)"] },
      { type: "output", q: "Queue<Integer> q = new LinkedList<>();\nq.add(1);\nq.add(2);\nq.poll();\nq.add(3);\nSystem.out.println(q.poll() + \" \" + q.size());", answers: ["2 1"] }
    ]
  },

  // ===== PriorityQueue =====
  {
    id: "pq", cat: "PriorityQueue", name: "pq.add(x) / pq.remove() / pq.poll() / pq.peek() / pq.size()",
    sig: "boolean add(E) · E remove() · E poll() · E peek() · int size()",
    desc: "기본은 최소 힙이라 가장 작은 값이 먼저 나온다. poll과 remove는 최솟값을 꺼내며 삭제(비었을 때 poll은 null, remove는 예외), peek은 삭제 없이 확인만 한다. 카드 정렬(그리디)에서 가장 작은 두 묶음을 합칠 때 쓴다.",
    example: "PriorityQueue<Integer> pq = new PriorityQueue<>();\npq.add(5);\npq.add(2);\nint a = pq.remove();\nint b = pq.remove();\npq.add(a + b);",
    usedIn: ["p036", "p067"],
    quiz: [
      { type: "write", q: "정수 우선순위 큐 pq 선언 및 생성 (한 줄)", answers: ["PriorityQueue<Integer> pq = new PriorityQueue<>()", "PriorityQueue<Integer> pq = new PriorityQueue<Integer>()"] },
      { type: "write", q: "우선순위 큐에서 가장 작은 값을 꺼내며 삭제", answers: ["pq.poll()", "pq.remove()"] },
      { type: "write", q: "우선순위 큐의 가장 작은 값을 삭제하지 않고 확인", answers: ["pq.peek()"] },
      { type: "output", q: "PriorityQueue<Integer> pq = new PriorityQueue<>();\npq.add(5);\npq.add(2);\npq.add(8);\nSystem.out.println(pq.poll() + \" \" + pq.peek() + \" \" + pq.size());", answers: ["2 5 2"] }
    ]
  },

  // ===== 문자열 / 출력 =====
  {
    id: "split", cat: "문자열", name: "String.split(구분자)",
    sig: "String[] split(String regex)",
    desc: "문자열을 구분자로 잘라 배열로 돌려준다. 인자는 정규식이라 '+'처럼 정규식 특수문자는 그냥 쓰면 오류가 난다(\"+\"는 PatternSyntaxException). 그래서 \"[+]\" 또는 \"\\\\+\"로 쓴다. \"-\"는 특수문자가 아니라 그대로 된다. 괄호/수식 문제에서 '-'로 먼저 자르고 '+'로 다시 자른다.",
    example: "String[] a = \"10+20-30\".split(\"-\");   // [\"10+20\", \"30\"]\nString[] b = a[0].split(\"[+]\");      // [\"10\", \"20\"]",
    usedIn: ["p039"],
    quiz: [
      { type: "write", q: "문자열 s 를 '-' 기준으로 잘라 String[] a 에 저장", answers: ["String[] a = s.split(\"-\")"] },
      { type: "write", q: "문자열 s 를 '+' 기준으로 잘라 String[] a 에 저장 (정규식 문자 클래스 사용)", answers: ["String[] a = s.split(\"[+]\")"] },
      { type: "output", q: "String[] s = \"10+20-30\".split(\"-\");\nSystem.out.println(s.length);", answers: ["2"] },
      { type: "output", q: "String[] s = \"10+20-30\".split(\"-\");\nSystem.out.println(s[1]);", answers: ["30"] }
    ]
  },
  {
    id: "print", cat: "문자열", name: "System.out.print / println",
    sig: "void print(x) · void println(x)",
    desc: "print는 줄바꿈 없이, println은 출력 뒤에 줄바꿈을 붙인다.",
    example: "System.out.print(1);\nSystem.out.print(2);\nSystem.out.println(3);\nSystem.out.print(4);",
    usedIn: ["p023", "p029", "p035"],
    quiz: [
      { type: "write", q: "변수 count 를 출력하고 줄바꿈", answers: ["System.out.println(count)"] },
      { type: "output", q: "System.out.print(1);\nSystem.out.print(2);\nSystem.out.println(3);\nSystem.out.print(4);", answers: ["123 4"] }
    ]
  },
  {
    id: "string-concat", cat: "문자열", name: "String + int 연결",
    sig: "String + int → String",
    desc: "+ 는 왼쪽부터 계산한다. 양쪽이 모두 숫자면 덧셈이고, 한쪽이 String이 되는 순간부터는 이어붙이기(연결)가 된다.",
    example: "System.out.println(1 + 2 + \"a\" + 1 + 2);   // 3a12",
    usedIn: ["p029", "p049"],
    quiz: [
      { type: "output", q: "System.out.println(1 + 2 + \"a\" + 1 + 2);", answers: ["3a12"] },
      { type: "output", q: "System.out.println(\"a\" + 1 + 2);", answers: ["a12"] },
      { type: "output", q: "int n = 7;\nSystem.out.println(n + \" \" + n);", answers: ["7 7"] }
    ]
  },

  // ===== 연산자 =====
  {
    id: "int-div", cat: "연산자", name: "정수 나눗셈 / 와 나머지 %",
    sig: "int / int → int (소수점 버림) · int % int → 나머지",
    desc: "int끼리 나누면 소수점 이하를 버린다(0 방향). 코인 문제에서 K / A[i]는 동전 개수, K % A[i]는 남은 금액이다. 음수의 % 는 피제수와 같은 부호가 된다.",
    example: "int k = 4790;\nint cnt = k / 1000;   // 4\nk = k % 1000;         // 790",
    usedIn: ["p035"],
    quiz: [
      { type: "write", q: "금액 K 를 동전 A[i] 로 거슬러 줄 때 쓰는 동전 개수 (식 하나)", answers: ["K / A[i]", "K/A[i]"] },
      { type: "write", q: "K 에 A[i] 로 거슬러 준 뒤 남은 금액을 K 에 다시 대입", answers: ["K = K % A[i]", "K %= A[i]"] },
      { type: "output", q: "System.out.println(7 / 2 + \" \" + 7 % 2);", answers: ["3 1"] },
      { type: "output", q: "System.out.println(-7 / 2 + \" \" + -7 % 2);", answers: ["-3 -1"] }
    ]
  },
  {
    id: "assign-expr", cat: "연산자", name: "대입식도 값을 가진다 (return parent[a] = find(parent[a]))",
    sig: "x = expr → expr 의 값을 x 에 저장하고 그 값을 돌려줌",
    desc: "대입 연산 자체가 값을 가진다. 유니온 파인드의 경로 압축에서 find 결과를 parent[a]에 저장하면서 동시에 반환할 때 쓴다. 이렇게 하면 다음 find부터 대표 노드에 바로 닿는다.",
    example: "static int find(int a) {\n    if (parent[a] == a) return a;\n    return parent[a] = find(parent[a]);\n}",
    usedIn: ["p053", "p067"],
    quiz: [
      { type: "write", q: "경로 압축: find(parent[a]) 결과를 parent[a] 에 저장하면서 반환 (한 줄)", answers: ["return parent[a] = find(parent[a])"] },
      { type: "output", q: "int a, b;\na = (b = 5) + 1;\nSystem.out.println(a + \" \" + b);", answers: ["6 5"] },
      { type: "output", q: "int x, y;\nx = y = 3;\ny = y + 1;\nSystem.out.println(x + \" \" + y);", answers: ["3 4"] }
    ]
  }
];
