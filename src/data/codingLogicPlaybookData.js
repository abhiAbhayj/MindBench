export const LOGIC_PLAYBOOK = [
  {
    id: 'logic-hashmap',
    title: 'Hash Map / Instant Memory',
    badge: 'O(n) Speedup',
    whenAskFor: 'Find a pair, duplicate, missing number, or count frequency',
    problemClues: ['"Find two numbers adding to target"', '"Check if duplicate exists"', '"Count occurrences"'],
    naiveApproach: 'Two nested loops comparing every element with every other element -> takes n * n checks (slow!).',
    smartLogic: 'Remember each item you have already walked past in a Hash Map / Set so you check "Do I need `target - current`?" in 1 instant lookup!',
    whyBetter: 'Drops time from O(n²) (~10 billion ops for 100k items) to O(n) (~100k ops). You trade a little extra memory for huge speed.',
    thinkingSteps: [
      'Create an empty map storing `value -> index` (or a Set if you only need yes/no).',
      'Walk through the array element by element (`i`, `num`).',
      'Calculate `needed = target - num`.',
      'Check if `needed` is ALREADY in the map: if yes, return `[seen[needed], i]`. Otherwise store `seen[num] = i`.',
    ],
    dryRun: 'nums = [2, 7, 11], target = 9 -> Step 1: num=2, need=7 (not in map -> save 2:0). Step 2: num=7, need=2 (FOUND at 0! Return [0, 1]).',
    codeByLang: {
      python: {
        code: `def two_sum(nums, target):
  seen = {} # stores number -> index
  for i, num in enumerate(nums):
    need = target - num
    if need in seen:
      return [seen[need], i]
    seen[num] = i
  return []

print(two_sum([2, 7, 11, 15], 9))`,
        testCase: 'Output: [0, 1]',
      },
      javascript: {
        code: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}

console.log(twoSum([2, 7, 11, 15], 9));`,
        testCase: 'Output: [0, 1]',
      },
      java: {
        code: `static int[] twoSum(int[] nums, int target) {
  HashMap<Integer, Integer> seen = new HashMap<>();
  for (int i = 0; i < nums.length; i++) {
    int need = target - nums[i];
    if (seen.containsKey(need)) {
      return new int[] { seen.get(need), i };
    }
    seen.put(nums[i], i);
  }
  return new int[] {};
}`,
        testCase: 'Returns {0, 1} for [2, 7, 11, 15], target 9',
      },
      cpp: {
        code: `vector<int> twoSum(vector<int>& nums, int target) {
  unordered_map<int, int> seen;
  for (int i = 0; i < nums.size(); i++) {
    int need = target - nums[i];
    if (seen.count(need)) return {seen[need], i};
    seen[nums[i]] = i;
  }
  return {};
}`,
        testCase: 'Returns {0, 1} for {2, 7, 11, 15}, target 9',
      },
      c: {
        code: `// In C (without built-in HashMap), for small non-negative ranges use a lookup table
// or sort + Two Pointers when extra libraries are unavailable.
void findPair(int nums[], int n, int target) {
  int seen[1001];
  for (int i = 0; i <= 1000; i++) seen[i] = -1;
  for (int i = 0; i < n; i++) {
    int need = target - nums[i];
    if (need >= 0 && seen[need] != -1) {
      printf("Indices: %d, %d\\n", seen[need], i);
      return;
    }
    seen[nums[i]] = i;
  }
}`,
        testCase: 'Prints: Indices: 0, 1 for {2, 7, 11, 15}, target 9',
      },
      typescript: {
        code: `function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need)!, i];
    seen.set(nums[i], i);
  }
  return [];
}`,
        testCase: 'Returns [0, 1] with full type safety',
      },
      go: {
        code: `func twoSum(nums []int, target int) []int {
  seen := make(map[int]int)
  for i, num := range nums {
    need := target - num
    if idx, ok := seen[need]; ok {
      return []int{idx, i}
    }
    seen[num] = i
  }
  return nil
}`,
        testCase: 'Returns [0, 1]',
      },
      csharp: {
        code: `static int[] TwoSum(int[] nums, int target) {
  var seen = new Dictionary<int, int>();
  for (int i = 0; i < nums.Length; i++) {
    int need = target - nums[i];
    if (seen.TryGetValue(need, out int idx)) {
      return new int[] { idx, i };
    }
    seen[nums[i]] = i;
  }
  return Array.Empty<int>();
}`,
        testCase: 'Returns [0, 1]',
      },
    },
  },
  {
    id: 'logic-two-pointers',
    title: 'Two Pointers (Opposite Ends)',
    badge: 'O(n) Time · O(1) Space',
    whenAskFor: 'Check palindrome, reverse in-place, or find pair in a SORTED array',
    problemClues: ['"Is string a palindrome?"', '"Sorted array pair sum"', '"Reverse array in-place"'],
    naiveApproach: 'Creating a whole copy in reverse OR testing all pairs with nested loops.',
    smartLogic: 'Place one finger `left = 0` at the start and one finger `right = length - 1` at the end. Compare both and step them toward each other!',
    whyBetter: 'Uses ZERO extra array memory (`O(1)` space) and touches each item at most once (`O(n)` time).',
    thinkingSteps: [
      'Initialize `left = 0` and `right = length - 1`.',
      'Loop `while (left < right)`.',
      'Compare `items[left]` and `items[right]` (either swap them, check mismatch, or move whichever side makes sum closer to target).',
      'Move inward: `left++` and `right--`.',
    ],
    dryRun: '"madam": left=0 (m), right=4 (m) match -> left=1 (a), right=3 (a) match -> left=2 stops -> True!',
    codeByLang: {
      python: {
        code: `def is_palindrome(s):
  left, right = 0, len(s) - 1
  while left < right:
    if s[left] != s[right]:
      return False
    left += 1
    right -= 1
  return True

print(is_palindrome("radar"))`,
        testCase: 'Output: True',
      },
      javascript: {
        code: `function isPalindrome(s) {
  let left = 0, right = s.length - 1;
  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++;
    right--;
  }
  return true;
}

console.log(isPalindrome("radar"));`,
        testCase: 'Output: true',
      },
      java: {
        code: `static boolean isPalindrome(String s) {
  int left = 0, right = s.length() - 1;
  while (left < right) {
    if (s.charAt(left) != s.charAt(right)) return false;
    left++;
    right--;
  }
  return true;
}`,
        testCase: 'isPalindrome("radar") -> true',
      },
      cpp: {
        code: `bool isPalindrome(const string& s) {
  int left = 0, right = (int)s.size() - 1;
  while (left < right) {
    if (s[left] != s[right]) return false;
    left++;
    right--;
  }
  return true;
}`,
        testCase: 'isPalindrome("radar") -> true',
      },
      c: {
        code: `#include <string.h>
int isPalindrome(const char s[]) {
  int left = 0, right = strlen(s) - 1;
  while (left < right) {
    if (s[left] != s[right]) return 0;
    left++;
    right--;
  }
  return 1;
}`,
        testCase: 'isPalindrome("radar") -> 1',
      },
      typescript: {
        code: `function isPalindrome(s: string): boolean {
  let left = 0, right = s.length - 1;
  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++;
    right--;
  }
  return true;
}`,
        testCase: 'isPalindrome("radar") -> true',
      },
      go: {
        code: `func isPalindrome(s string) bool {
  left, right := 0, len(s)-1
  for left < right {
    if s[left] != s[right] {
      return false
    }
    left++
    right--
  }
  return true
}`,
        testCase: 'isPalindrome("radar") -> true',
      },
      csharp: {
        code: `static bool IsPalindrome(string s) {
  int left = 0, right = s.Length - 1;
  while (left < right) {
    if (s[left] != s[right]) return false;
    left++;
    right--;
  }
  return true;
}`,
        testCase: 'IsPalindrome("radar") -> True',
      },
    },
  },
  {
    id: 'logic-sliding-window',
    title: 'Sliding Window (No Re-Summing)',
    badge: 'O(n) Contiguous',
    whenAskFor: 'Find maximum sum or longest streak of consecutive items ("subarray of size k")',
    problemClues: ['"Maximum sum of k consecutive elements"', '"Longest substring without repeating"', '"Subarray streak"'],
    naiveApproach: 'At every starting spot, run an inner loop summing all `k` elements from scratch (`n * k` work!).',
    smartLogic: 'Maintain a running `windowSum`. When the window slides 1 step right, simply ADD the new incoming item and SUBTRACT the item that fell off the left!',
    whyBetter: 'Reuses the overlapping sum from the previous window -> always `O(n)` even if `k = 50,000`!',
    thinkingSteps: [
      'Sum the first `k` elements to get the initial `windowSum`, and set `best = windowSum`.',
      'Loop index `i` starting from `k` to `length - 1`.',
      'Update `windowSum += nums[i] - nums[i - k]` (add right edge, drop left edge).',
      'Update `best = max(best, windowSum)`.',
    ],
    dryRun: '[2, 1, 5, 1, 3], k=3 -> Start [2,1,5]=8. Next: 8 + 1 - 2 = 7. Next: 7 + 3 - 1 = 9 -> Best = 9!',
    codeByLang: {
      python: {
        code: `def max_window_sum(nums, k):
  window_sum = sum(nums[:k])
  best = window_sum
  for i in range(k, len(nums)):
    window_sum += nums[i] - nums[i - k]
    best = max(best, window_sum)
  return best

print(max_window_sum([2, 1, 5, 1, 3], 3))`,
        testCase: 'Output: 9',
      },
      javascript: {
        code: `function maxWindowSum(nums, k) {
  let windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += nums[i];
  let best = windowSum;
  for (let i = k; i < nums.length; i++) {
    windowSum += nums[i] - nums[i - k];
    best = Math.max(best, windowSum);
  }
  return best;
}

console.log(maxWindowSum([2, 1, 5, 1, 3], 3));`,
        testCase: 'Output: 9',
      },
      java: {
        code: `static int maxWindowSum(int[] nums, int k) {
  int windowSum = 0;
  for (int i = 0; i < k; i++) windowSum += nums[i];
  int best = windowSum;
  for (int i = k; i < nums.length; i++) {
    windowSum += nums[i] - nums[i - k];
    best = Math.max(best, windowSum);
  }
  return best;
}`,
        testCase: 'maxWindowSum({2, 1, 5, 1, 3}, 3) -> 9',
      },
      cpp: {
        code: `int maxWindowSum(const vector<int>& nums, int k) {
  int windowSum = 0;
  for (int i = 0; i < k; i++) windowSum += nums[i];
  int best = windowSum;
  for (int i = k; i < nums.size(); i++) {
    windowSum += nums[i] - nums[i - k];
    best = max(best, windowSum);
  }
  return best;
}`,
        testCase: 'maxWindowSum({2, 1, 5, 1, 3}, 3) -> 9',
      },
      c: {
        code: `int maxWindowSum(int nums[], int n, int k) {
  int windowSum = 0;
  for (int i = 0; i < k; i++) windowSum += nums[i];
  int best = windowSum;
  for (int i = k; i < n; i++) {
    windowSum += nums[i] - nums[i - k];
    if (windowSum > best) best = windowSum;
  }
  return best;
}`,
        testCase: 'Returns 9 for {2, 1, 5, 1, 3}, k = 3',
      },
      typescript: {
        code: `function maxWindowSum(nums: number[], k: number): number {
  let windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += nums[i];
  let best = windowSum;
  for (let i = k; i < nums.length; i++) {
    windowSum += nums[i] - nums[i - k];
    best = Math.max(best, windowSum);
  }
  return best;
}`,
        testCase: 'Returns 9',
      },
      go: {
        code: `func maxWindowSum(nums []int, k int) int {
  windowSum := 0
  for i := 0; i < k; i++ {
    windowSum += nums[i]
  }
  best := windowSum
  for i := k; i < len(nums); i++ {
    windowSum += nums[i] - nums[i-k]
    if windowSum > best {
      best = windowSum
    }
  }
  return best
}`,
        testCase: 'Returns 9',
      },
      csharp: {
        code: `static int MaxWindowSum(int[] nums, int k) {
  int windowSum = 0;
  for (int i = 0; i < k; i++) windowSum += nums[i];
  int best = windowSum;
  for (int i = k; i < nums.Length; i++) {
    windowSum += nums[i] - nums[i - k];
    best = Math.Max(best, windowSum);
  }
  return best;
}`,
        testCase: 'Returns 9',
      },
    },
  },
  {
    id: 'logic-binary-search',
    title: 'Binary Search (Cut Search Space in Half)',
    badge: 'O(log n) Sorted',
    whenAskFor: 'Find a value, lower/upper bound, or threshold in SORTED data',
    problemClues: ['"Sorted array"', '"Find in O(log n) time"', '"First or last occurrence"'],
    naiveApproach: 'Linear scan from index `0` to end (`O(n)` — takes up to 1,000,000 steps for 1M items).',
    smartLogic: 'Check the MIDDLE item! If target is smaller, throw away the entire right half; if larger, throw away the entire left half.',
    whyBetter: 'Searching 1,000,000 sorted names takes at most 20 comparisons instead of 1,000,000! (Always compute `mid = left + (right - left) / 2` to prevent integer overflow.)',
    thinkingSteps: [
      'Set `left = 0` and `right = length - 1`.',
      'Loop `while (left <= right)`.',
      'Compute middle `mid = left + (right - left) / 2`.',
      'If `nums[mid] == target`, return `mid`. If `nums[mid] < target`, move `left = mid + 1`; else move `right = mid - 1`.',
    ],
    dryRun: '[3, 8, 12, 19, 25], target=19 -> mid=2 (12 < 19 -> left=3) -> mid=3 (19 == 19 -> return 3)!',
    codeByLang: {
      python: {
        code: `def binary_search(nums, target):
  left, right = 0, len(nums) - 1
  while left <= right:
    mid = left + (right - left) // 2
    if nums[mid] == target:
      return mid
    elif nums[mid] < target:
      left = mid + 1
    else:
      right = mid - 1
  return -1

print(binary_search([3, 8, 12, 19, 25], 19))`,
        testCase: 'Output: 3',
      },
      javascript: {
        code: `function binarySearch(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

console.log(binarySearch([3, 8, 12, 19, 25], 19));`,
        testCase: 'Output: 3',
      },
      java: {
        code: `static int binarySearch(int[] nums, int target) {
  int left = 0, right = nums.length - 1;
  while (left <= right) {
    int mid = left + (right - left) / 2;
    if (nums[mid] == target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
        testCase: 'Returns index 3',
      },
      cpp: {
        code: `int binarySearch(const vector<int>& nums, int target) {
  int left = 0, right = (int)nums.size() - 1;
  while (left <= right) {
    int mid = left + (right - left) / 2;
    if (nums[mid] == target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
        testCase: 'Returns index 3',
      },
      c: {
        code: `int binarySearch(int nums[], int n, int target) {
  int left = 0, right = n - 1;
  while (left <= right) {
    int mid = left + (right - left) / 2;
    if (nums[mid] == target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
        testCase: 'Returns index 3',
      },
      typescript: {
        code: `function binarySearch(nums: number[], target: number): number {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
        testCase: 'Returns index 3',
      },
      go: {
        code: `func binarySearch(nums []int, target int) int {
  left, right := 0, len(nums)-1
  for left <= right {
    mid := left + (right-left)/2
    if nums[mid] == target {
      return mid
    } else if nums[mid] < target {
      left = mid + 1
    } else {
      right = mid - 1
    }
  }
  return -1
}`,
        testCase: 'Returns index 3',
      },
      csharp: {
        code: `static int BinarySearch(int[] nums, int target) {
  int left = 0, right = nums.Length - 1;
  while (left <= right) {
    int mid = left + (right - left) / 2;
    if (nums[mid] == target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
        testCase: 'Returns index 3',
      },
    },
  },
  {
    id: 'logic-stack',
    title: 'Stack (LIFO — Last Opened Closes First)',
    badge: 'O(n) Matching',
    whenAskFor: 'Match nested brackets `({[]})`, undo history, or remember most recent item',
    problemClues: ['"Valid parentheses"', '"Undo / Back button"', '"Nearest previous smaller/greater"'],
    naiveApproach: 'Simple integer counter fails on `([)]` because counts are equal (`1` and `1`) even though order is wrong!',
    smartLogic: 'Push every opening bracket onto a stack. When a closing bracket appears, ONLY check the TOP of the stack — it must be the exact matching opener!',
    whyBetter: 'A Stack guarantees the most recently opened item is resolved first (Last-In, First-Out), handling infinite nesting cleanly in `O(n)`.',
    thinkingSteps: [
      'Create an empty stack (array/list/Stack).',
      'If character is `(`, `[`, or `{`, push it onto the stack.',
      'If character is closing (`)`, `]`, `}`), check stack is NOT empty and top matches — pop top.',
      'At the very end, return `true` ONLY if stack is completely empty!',
    ],
    dryRun: '"([)]" -> push "(" -> push "[" -> see ")" -> top is "[" (mismatch!) -> return False!',
    codeByLang: {
      python: {
        code: `def is_valid_brackets(s):
  pairs = {")": "(", "]": "[", "}": "{"}
  stack = []
  for ch in s:
    if ch in pairs:
      if not stack or stack.pop() != pairs[ch]:
        return False
    else:
      stack.append(ch)
  return len(stack) == 0

print(is_valid_brackets("({[]})"))`,
        testCase: 'Output: True',
      },
      javascript: {
        code: `function isValidBrackets(s) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const ch of s) {
    if (pairs[ch]) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
}

console.log(isValidBrackets("({[]})"));`,
        testCase: 'Output: true',
      },
      java: {
        code: `static boolean isValidBrackets(String s) {
  ArrayDeque<Character> stack = new ArrayDeque<>();
  for (char ch : s.toCharArray()) {
    if (ch == '(') stack.push(')');
    else if (ch == '[') stack.push(']');
    else if (ch == '{') stack.push('}');
    else if (stack.isEmpty() || stack.pop() != ch) return false;
  }
  return stack.isEmpty();
}`,
        testCase: 'Tip: pushing expected closer keeps the check super clean! -> true',
      },
      cpp: {
        code: `bool isValidBrackets(const string& s) {
  stack<char> st;
  for (char ch : s) {
    if (ch == '(') st.push(')');
    else if (ch == '[') st.push(']');
    else if (ch == '{') st.push('}');
    else {
      if (st.empty() || st.top() != ch) return false;
      st.pop();
    }
  }
  return st.empty();
}`,
        testCase: 'Returns true for "({[]})"',
      },
      c: {
        code: `int isValidBrackets(const char s[]) {
  char stack[1000];
  int top = -1;
  for (int i = 0; s[i] != '\\0'; i++) {
    char ch = s[i];
    if (ch == '(') stack[++top] = ')';
    else if (ch == '[') stack[++top] = ']';
    else if (ch == '{') stack[++top] = '}';
    else if (top < 0 || stack[top--] != ch) return 0;
  }
  return top == -1;
}`,
        testCase: 'Returns 1 for "({[]})"',
      },
      typescript: {
        code: `function isValidBrackets(s: string): boolean {
  const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const stack: string[] = [];
  for (const ch of s) {
    if (pairs[ch]) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
}`,
        testCase: 'Returns true',
      },
      go: {
        code: `func isValidBrackets(s string) bool {
  stack := []rune{}
  for _, ch := range s {
    switch ch {
    case '(': stack = append(stack, ')')
    case '[': stack = append(stack, ']')
    case '{': stack = append(stack, '}')
    default:
      if len(stack) == 0 || stack[len(stack)-1] != ch {
        return false
      }
      stack = stack[:len(stack)-1]
    }
  }
  return len(stack) == 0
}`,
        testCase: 'Returns true',
      },
      csharp: {
        code: `static bool IsValidBrackets(string s) {
  var stack = new Stack<char>();
  foreach (char ch in s) {
    if (ch == '(') stack.Push(')');
    else if (ch == '[') stack.Push(']');
    else if (ch == '{') stack.Push('}');
    else if (stack.Count == 0 || stack.Pop() != ch) return false;
  }
  return stack.Count == 0;
}`,
        testCase: 'Returns True',
      },
    },
  },
  {
    id: 'logic-queue',
    title: 'Queue (FIFO — First Come, First Served)',
    badge: 'Level Order / BFS',
    whenAskFor: 'Process tasks in exact arrival order or explore shortest paths step by step',
    problemClues: ['"Print queue / Task scheduler"', '"Level order traversal"', '"Shortest steps in unweighted grid"'],
    naiveApproach: 'Removing index `0` from a regular array (`arr.shift()`) forces every remaining item to shift left (`O(n)` per pop!).',
    smartLogic: 'Add new items at the BACK and remove finished items from the FRONT (`deque` in Python, `ArrayDeque` in Java, `queue` in C++).',
    whyBetter: 'Queues naturally explore everything 1 step away before touching anything 2 steps away — guaranteeing the shortest path first.',
    thinkingSteps: [
      'Push starting task/node into the queue.',
      'Loop `while (queue is not empty)`.',
      'Pop from the FRONT (`popleft()` / `poll()` / `front() + pop()`).',
      'Process it, and push any newly discovered follow-up tasks to the BACK.',
    ],
    dryRun: 'Queue ["TaskA", "TaskB"] -> Pop "TaskA", add "TaskC" -> Pop "TaskB" -> Pop "TaskC". Order matches arrival!',
    codeByLang: {
      python: {
        code: `from collections import deque

tasks = deque(["Email", "Build", "Deploy"])
while tasks:
  current = tasks.popleft() # O(1) removal from front
  print("Running:", current)`,
        testCase: 'Output: Email -> Build -> Deploy',
      },
      javascript: {
        code: `const tasks = ["Email", "Build", "Deploy"];
let head = 0; // pointer avoids costly array.shift() on huge lists

while (head < tasks.length) {
  const current = tasks[head++];
  console.log("Running:", current);
}`,
        testCase: 'Output: Email -> Build -> Deploy',
      },
      java: {
        code: `Queue<String> tasks = new ArrayDeque<>();
tasks.offer("Email");
tasks.offer("Build");
tasks.offer("Deploy");

while (!tasks.isEmpty()) {
  System.out.println("Running: " + tasks.poll());
}`,
        testCase: 'Output: Email -> Build -> Deploy',
      },
      cpp: {
        code: `queue<string> tasks;
tasks.push("Email");
tasks.push("Build");
tasks.push("Deploy");

while (!tasks.empty()) {
  cout << "Running: " << tasks.front() << endl;
  tasks.pop();
}`,
        testCase: 'Output: Email -> Build -> Deploy',
      },
      c: {
        code: `const char* tasks[10] = {"Email", "Build", "Deploy"};
int front = 0, rear = 3;

while (front < rear) {
  printf("Running: %s\\n", tasks[front++]);
}`,
        testCase: 'Output: Email -> Build -> Deploy',
      },
      typescript: {
        code: `const tasks: string[] = ["Email", "Build", "Deploy"];
let head = 0;

while (head < tasks.length) {
  const current = tasks[head++];
  console.log("Running:", current);
}`,
        testCase: 'Output: Email -> Build -> Deploy',
      },
      go: {
        code: `tasks := []string{"Email", "Build", "Deploy"}
for len(tasks) > 0 {
  current := tasks[0]
  tasks = tasks[1:] // pop from front
  fmt.Println("Running:", current)
}`,
        testCase: 'Output: Email -> Build -> Deploy',
      },
      csharp: {
        code: `var tasks = new Queue<string>(new[] { "Email", "Build", "Deploy" });
while (tasks.Count > 0) {
  Console.WriteLine("Running: " + tasks.Dequeue());
}`,
        testCase: 'Output: Email -> Build -> Deploy',
      },
    },
  },
  {
    id: 'logic-recursion',
    title: 'Recursion + Base Case',
    badge: 'Divide & Conquer',
    whenAskFor: 'Problem repeats inside itself (Trees, Folders inside Folders, Permutations)',
    problemClues: ['"Trees / nested folders"', '"All subsets or permutations"', '"n! or Fibonacci definition"'],
    naiveApproach: 'Trying to keep 10 nested loops when depth isn’t fixed in advance.',
    smartLogic: 'Write TWO parts only: (1) BASE CASE where the answer is trivial (`n <= 1`), and (2) RECURSIVE STEP calling the SAME function on a strictly smaller input (`n - 1`).',
    whyBetter: 'Turns complex hierarchical problems (folder scan, Merge Sort, Trees) into 5 clean readable lines.',
    thinkingSteps: [
      'Always write the STOP condition (`Base Case`) on Line 1 first so it never crashes with StackOverflow.',
      'Assume the function already works for `n - 1` (leap of faith!).',
      'Combine `n` with the result of `solve(n - 1)`.',
    ],
    dryRun: 'fact(4) = 4 * fact(3) = 4 * 3 * fact(2) = 4 * 3 * 2 * fact(1) -> base case 1 -> 24!',
    codeByLang: {
      python: {
        code: `def factorial(n):
  if n <= 1:            # 1. Base case (STOP rule)
    return 1
  return n * factorial(n - 1) # 2. Smaller subproblem

print(factorial(5))`,
        testCase: 'Output: 120',
      },
      javascript: {
        code: `function factorial(n) {
  if (n <= 1) return 1;      // Base case
  return n * factorial(n - 1);
}

console.log(factorial(5));`,
        testCase: 'Output: 120',
      },
      java: {
        code: `static long factorial(int n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}`,
        testCase: 'factorial(5) -> 120',
      },
      cpp: {
        code: `long long factorial(int n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}`,
        testCase: 'factorial(5) -> 120',
      },
      c: {
        code: `long long factorial(int n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}`,
        testCase: 'factorial(5) -> 120',
      },
      typescript: {
        code: `function factorial(n: number): number {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}`,
        testCase: 'factorial(5) -> 120',
      },
      go: {
        code: `func factorial(n int) int {
  if n <= 1 {
    return 1
  }
  return n * factorial(n-1)
}`,
        testCase: 'factorial(5) -> 120',
      },
      csharp: {
        code: `static long Factorial(int n) {
  if (n <= 1) return 1;
  return n * Factorial(n - 1);
}`,
        testCase: 'Factorial(5) -> 120',
      },
    },
  },
  {
    id: 'logic-dp',
    title: 'Dynamic Programming (Remember Past Answers)',
    badge: 'O(n) vs O(2^n)',
    whenAskFor: '"How many ways...", "Min cost / Max profit" where small answers overlap repeatedly',
    problemClues: ['"Number of ways to climb n stairs"', '"Minimum coins"', '"Knapsack / Grid paths"'],
    naiveApproach: 'Plain recursion `ways(n - 1) + ways(n - 2)` recalculates `ways(10)` millions of times -> hangs above `n = 45`!',
    smartLogic: 'Build answers bottom-up (from stair `1` up to `n`), saving each step in variables/array so you NEVER calculate the same subproblem twice!',
    whyBetter: 'Turns an impossible 100-year `O(2^n)` calculation into instant `O(n)` (~50 simple additions for `n = 50`)!',
    thinkingSteps: [
      'Solve tiny base steps by hand: 1 way to reach stair 1, 2 ways to reach stair 2.',
      'To reach step `i`, you came from step `i - 1` or step `i - 2`, so `ways[i] = ways[i - 1] + ways[i - 2]`.',
      'Loop from `3` up to `n` sliding just two variables (`prev2`, `prev1`).',
    ],
    dryRun: 'Stairs: 1->1 way, 2->2 ways, 3->(1+2)=3 ways, 4->(2+3)=5 ways, 5->(3+5)=8 ways!',
    codeByLang: {
      python: {
        code: `def climb_stairs(n):
  if n <= 2:
    return n
  prev2, prev1 = 1, 2
  for _ in range(3, n + 1):
    prev2, prev1 = prev1, prev2 + prev1
  return prev1

print("Ways for 5 stairs:", climb_stairs(5))`,
        testCase: 'Output: Ways for 5 stairs: 8',
      },
      javascript: {
        code: `function climbStairs(n) {
  if (n <= 2) return n;
  let prev2 = 1, prev1 = 2;
  for (let i = 3; i <= n; i++) {
    const curr = prev2 + prev1;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}

console.log("Ways for 5 stairs:", climbStairs(5));`,
        testCase: 'Output: Ways for 5 stairs: 8',
      },
      java: {
        code: `static int climbStairs(int n) {
  if (n <= 2) return n;
  int prev2 = 1, prev1 = 2;
  for (int i = 3; i <= n; i++) {
    int curr = prev2 + prev1;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}`,
        testCase: 'climbStairs(5) -> 8',
      },
      cpp: {
        code: `int climbStairs(int n) {
  if (n <= 2) return n;
  int prev2 = 1, prev1 = 2;
  for (int i = 3; i <= n; i++) {
    int curr = prev2 + prev1;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}`,
        testCase: 'climbStairs(5) -> 8',
      },
      c: {
        code: `int climbStairs(int n) {
  if (n <= 2) return n;
  int prev2 = 1, prev1 = 2;
  for (int i = 3; i <= n; i++) {
    int curr = prev2 + prev1;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}`,
        testCase: 'climbStairs(5) -> 8',
      },
      typescript: {
        code: `function climbStairs(n: number): number {
  if (n <= 2) return n;
  let prev2 = 1, prev1 = 2;
  for (let i = 3; i <= n; i++) {
    const curr = prev2 + prev1;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}`,
        testCase: 'climbStairs(5) -> 8',
      },
      go: {
        code: `func climbStairs(n int) int {
  if n <= 2 {
    return n
  }
  prev2, prev1 := 1, 2
  for i := 3; i <= n; i++ {
    prev2, prev1 = prev1, prev2+prev1
  }
  return prev1
}`,
        testCase: 'climbStairs(5) -> 8',
      },
      csharp: {
        code: `static int ClimbStairs(int n) {
  if (n <= 2) return n;
  int prev2 = 1, prev1 = 2;
  for (int i = 3; i <= n; i++) {
    int curr = prev2 + prev1;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}`,
        testCase: 'ClimbStairs(5) -> 8',
      },
    },
  },
];

export const GUIDED_EXERCISES = [
  {
    id: 'ex-second-largest',
    title: 'Find Largest & Second Largest (Without Sorting)',
    difficulty: 'Beginner',
    pattern: 'Single-Pass Two-Variable Tracking',
    problemStatement: 'Given `[14, 35, 1, 34, 10]`, find the 2nd largest unique value (`34`).',
    howToThink: [
      'Beginner temptation: sort the array descending and take index 1 — takes `O(n log n)` AND breaks if duplicates like `[35, 35, 10]` exist!',
      'Smart single-pass logic: hold TWO variables `largest` and `second` starting very small (negative infinity / INT_MIN).',
      'When you see a number bigger than `largest`, demote the old `largest` into `second`, then update `largest`!',
      'Otherwise, if `num > second` AND `num != largest`, update just `second`.',
    ],
    whyThisLogic: 'Solves the entire problem in ONE loop (`O(n)` time, `O(1)` memory) and handles duplicate maximum values cleanly.',
    codeByLang: {
      python: {
        code: `def second_largest(nums):
  first = second = float('-inf')
  for x in nums:
    if x > first:
      second = first
      first = x
    elif x > second and x != first:
      second = x
  return second

print(second_largest([14, 35, 1, 35, 34, 10]))`,
        testCase: 'Output: 34',
      },
      javascript: {
        code: `function secondLargest(nums) {
  let first = -Infinity, second = -Infinity;
  for (const x of nums) {
    if (x > first) {
      second = first;
      first = x;
    } else if (x > second && x !== first) {
      second = x;
    }
  }
  return second;
}

console.log(secondLargest([14, 35, 1, 35, 34, 10]));`,
        testCase: 'Output: 34',
      },
      java: {
        code: `static int secondLargest(int[] nums) {
  int first = Integer.MIN_VALUE, second = Integer.MIN_VALUE;
  for (int x : nums) {
    if (x > first) {
      second = first;
      first = x;
    } else if (x > second && x != first) {
      second = x;
    }
  }
  return second;
}`,
        testCase: 'Returns 34',
      },
      cpp: {
        code: `#include <climits>
int secondLargest(const vector<int>& nums) {
  int first = INT_MIN, second = INT_MIN;
  for (int x : nums) {
    if (x > first) {
      second = first;
      first = x;
    } else if (x > second && x != first) {
      second = x;
    }
  }
  return second;
}`,
        testCase: 'Returns 34',
      },
      c: {
        code: `#include <limits.h>
int secondLargest(int nums[], int n) {
  int first = INT_MIN, second = INT_MIN;
  for (int i = 0; i < n; i++) {
    if (nums[i] > first) {
      second = first;
      first = nums[i];
    } else if (nums[i] > second && nums[i] != first) {
      second = nums[i];
    }
  }
  return second;
}`,
        testCase: 'Returns 34',
      },
      typescript: {
        code: `function secondLargest(nums: number[]): number {
  let first = -Infinity, second = -Infinity;
  for (const x of nums) {
    if (x > first) {
      second = first;
      first = x;
    } else if (x > second && x !== first) {
      second = x;
    }
  }
  return second;
}`,
        testCase: 'Returns 34',
      },
      go: {
        code: `import "math"

func secondLargest(nums []int) int {
  first, second := math.MinInt, math.MinInt
  for _, x := range nums {
    if x > first {
      second = first
      first = x
    } else if x > second && x != first {
      second = x
    }
  }
  return second
}`,
        testCase: 'Returns 34',
      },
      csharp: {
        code: `static int SecondLargest(int[] nums) {
  int first = int.MinValue, second = int.MinValue;
  foreach (int x in nums) {
    if (x > first) {
      second = first;
      first = x;
    } else if (x > second && x != first) {
      second = x;
    }
  }
  return second;
}`,
        testCase: 'Returns 34',
      },
    },
  },
  {
    id: 'ex-reverse-digits',
    title: 'Reverse a Number (Without Converting to Text)',
    difficulty: 'Beginner',
    pattern: 'While Loop + Modulo % + Integer Division /',
    problemStatement: 'Turn `1234` into `4321` mathematically using digits.',
    howToThink: [
      'Initialize `rev = 0`.',
      'While `n > 0`: grab last digit with `digit = n % 10`.',
      'Shift old `rev` left by multiplying by `10` and add `digit`: `rev = rev * 10 + digit`.',
      'Chop off last digit of `n`: `n = floor(n / 10)`.',
    ],
    whyThisLogic: 'Pure math uses `O(1)` memory (no string allocation) and teaches the exact digit-peeling pattern used in Palindrome Number & Armstrong Number!',
    codeByLang: {
      python: {
        code: `def reverse_number(n):
  rev = 0
  while n > 0:
    digit = n % 10
    rev = rev * 10 + digit
    n //= 10
  return rev

print(reverse_number(1234))`,
        testCase: 'Output: 4321',
      },
      javascript: {
        code: `function reverseNumber(n) {
  let rev = 0;
  while (n > 0) {
    const digit = n % 10;
    rev = rev * 10 + digit;
    n = Math.floor(n / 10);
  }
  return rev;
}

console.log(reverseNumber(1234));`,
        testCase: 'Output: 4321',
      },
      java: {
        code: `static int reverseNumber(int n) {
  int rev = 0;
  while (n > 0) {
    int digit = n % 10;
    rev = rev * 10 + digit;
    n /= 10;
  }
  return rev;
}`,
        testCase: 'reverseNumber(1234) -> 4321',
      },
      cpp: {
        code: `int reverseNumber(int n) {
  int rev = 0;
  while (n > 0) {
    int digit = n % 10;
    rev = rev * 10 + digit;
    n /= 10;
  }
  return rev;
}`,
        testCase: 'reverseNumber(1234) -> 4321',
      },
      c: {
        code: `int reverseNumber(int n) {
  int rev = 0;
  while (n > 0) {
    int digit = n % 10;
    rev = rev * 10 + digit;
    n /= 10;
  }
  return rev;
}`,
        testCase: 'reverseNumber(1234) -> 4321',
      },
      typescript: {
        code: `function reverseNumber(n: number): number {
  let rev = 0;
  while (n > 0) {
    const digit = n % 10;
    rev = rev * 10 + digit;
    n = Math.floor(n / 10);
  }
  return rev;
}`,
        testCase: 'Returns 4321',
      },
      go: {
        code: `func reverseNumber(n int) int {
  rev := 0
  for n > 0 {
    digit := n % 10
    rev = rev*10 + digit
    n /= 10
  }
  return rev
}`,
        testCase: 'Returns 4321',
      },
      csharp: {
        code: `static int ReverseNumber(int n) {
  int rev = 0;
  while (n > 0) {
    int digit = n % 10;
    rev = rev * 10 + digit;
    n /= 10;
  }
  return rev;
}`,
        testCase: 'Returns 4321',
      },
    },
  },
  {
    id: 'ex-first-unique',
    title: 'First Non-Repeating Character in a String',
    difficulty: 'Beginner -> Easy',
    pattern: 'Two-Pass Frequency Map',
    problemStatement: 'In `"swiss"`, `s` appears 3x, `w` appears 1x, `i` appears 1x -> return `"w"` (the FIRST unique one).',
    howToThink: [
      'Why fails with 1 pass? Before reaching the end of the word, you do not know if `"s"` will repeat later!',
      'Pass 1: Count every letter into a frequency map (`{s: 3, w: 1, i: 1}`).',
      'Pass 2: Walk the string again in original order — return the VERY FIRST letter whose count is `1`!',
    ],
    whyThisLogic: 'Guarantees `O(n)` speed AND preserves original left-to-right order cleanly.',
    codeByLang: {
      python: {
        code: `def first_unique(s):
  freq = {}
  for ch in s:
    freq[ch] = freq.get(ch, 0) + 1
  for ch in s:
    if freq[ch] == 1:
      return ch
  return None

print(first_unique("swiss"))`,
        testCase: 'Output: w',
      },
      javascript: {
        code: `function firstUnique(s) {
  const freq = new Map();
  for (const ch of s) freq.set(ch, (freq.get(ch) || 0) + 1);
  for (const ch of s) {
    if (freq.get(ch) === 1) return ch;
  }
  return null;
}

console.log(firstUnique("swiss"));`,
        testCase: 'Output: w',
      },
      java: {
        code: `static char firstUnique(String s) {
  int[] freq = new int[256];
  for (char ch : s.toCharArray()) freq[ch]++;
  for (char ch : s.toCharArray()) {
    if (freq[ch] == 1) return ch;
  }
  return '_';
}`,
        testCase: 'firstUnique("swiss") -> w',
      },
      cpp: {
        code: `char firstUnique(const string& s) {
  int freq[256] = {0};
  for (unsigned char ch : s) freq[ch]++;
  for (unsigned char ch : s) {
    if (freq[ch] == 1) return ch;
  }
  return '_';
}`,
        testCase: 'firstUnique("swiss") -> w',
      },
      c: {
        code: `char firstUnique(const char s[]) {
  int freq[256] = {0};
  for (int i = 0; s[i] != '\\0'; i++) freq[(unsigned char)s[i]]++;
  for (int i = 0; s[i] != '\\0'; i++) {
    if (freq[(unsigned char)s[i]] == 1) return s[i];
  }
  return '_';
}`,
        testCase: 'firstUnique("swiss") -> w',
      },
      typescript: {
        code: `function firstUnique(s: string): string | null {
  const freq = new Map<string, number>();
  for (const ch of s) freq.set(ch, (freq.get(ch) ?? 0) + 1);
  for (const ch of s) {
    if (freq.get(ch) === 1) return ch;
  }
  return null;
}`,
        testCase: 'Returns "w"',
      },
      go: {
        code: `func firstUnique(s string) string {
  freq := make(map[rune]int)
  for _, ch := range s {
    freq[ch]++
  }
  for _, ch := range s {
    if freq[ch] == 1 {
      return string(ch)
    }
  }
  return ""
}`,
        testCase: 'Returns "w"',
      },
      csharp: {
        code: `static char FirstUnique(string s) {
  int[] freq = new int[256];
  foreach (char ch in s) freq[ch]++;
  foreach (char ch in s) {
    if (freq[ch] == 1) return ch;
  }
  return '_';
}`,
        testCase: 'Returns w',
      },
    },
  },
  {
    id: 'ex-star-pattern',
    title: 'How Nested Loops Print Number / Star Patterns',
    difficulty: 'Beginner',
    pattern: 'Outer Loop = Rows · Inner Loop = Columns',
    problemStatement: 'Print a right-angled number triangle for `n = 4`: Row 1 prints `1`, Row 2 prints `1 2`, up to Row 4 `1 2 3 4`.',
    howToThink: [
      'Every pattern question follows ONE golden rule: Outer loop counts ROWS (`row = 1` to `n`).',
      'Inner loop counts COLUMNS on that single row (`col = 1` to `row`!).',
      'Print newline ONLY AFTER the inner loop finishes the whole row.',
    ],
    whyThisLogic: 'Once you stop guessing `i` and `j` and ask "What is the formula for columns in row `r`?", ANY triangle, pyramid, or matrix pattern becomes easy!',
    codeByLang: {
      python: {
        code: `n = 4
for row in range(1, n + 1):
  line = ""
  for col in range(1, row + 1):
    line += str(col) + " "
  print(line.strip())`,
        testCase: 'Prints 1 / 1 2 / 1 2 3 / 1 2 3 4',
      },
      javascript: {
        code: `const n = 4;
for (let row = 1; row <= n; row++) {
  let line = "";
  for (let col = 1; col <= row; col++) {
    line += col + " ";
  }
  console.log(line.trim());
}`,
        testCase: 'Prints 1 / 1 2 / 1 2 3 / 1 2 3 4',
      },
      java: {
        code: `int n = 4;
for (int row = 1; row <= n; row++) {
  for (int col = 1; col <= row; col++) {
    System.out.print(col + " ");
  }
  System.out.println(); // move to next row
}`,
        testCase: 'Prints 1 / 1 2 / 1 2 3 / 1 2 3 4',
      },
      cpp: {
        code: `int n = 4;
for (int row = 1; row <= n; row++) {
  for (int col = 1; col <= row; col++) {
    cout << col << " ";
  }
  cout << endl;
}`,
        testCase: 'Prints 1 / 1 2 / 1 2 3 / 1 2 3 4',
      },
      c: {
        code: `int n = 4;
for (int row = 1; row <= n; row++) {
  for (int col = 1; col <= row; col++) {
    printf("%d ", col);
  }
  printf("\\n");
}`,
        testCase: 'Prints 1 / 1 2 / 1 2 3 / 1 2 3 4',
      },
      typescript: {
        code: `const n: number = 4;
for (let row = 1; row <= n; row++) {
  let line = "";
  for (let col = 1; col <= row; col++) {
    line += col + " ";
  }
  console.log(line.trim());
}`,
        testCase: 'Prints 1 / 1 2 / 1 2 3 / 1 2 3 4',
      },
      go: {
        code: `n := 4
for row := 1; row <= n; row++ {
  for col := 1; col <= row; col++ {
    fmt.Print(col, " ")
  }
  fmt.Println()
}`,
        testCase: 'Prints 1 / 1 2 / 1 2 3 / 1 2 3 4',
      },
      csharp: {
        code: `int n = 4;
for (int row = 1; row <= n; row++) {
  for (int col = 1; col <= row; col++) {
    Console.Write(col + " ");
  }
  Console.WriteLine();
}`,
        testCase: 'Prints 1 / 1 2 / 1 2 3 / 1 2 3 4',
      },
    },
  },
];
