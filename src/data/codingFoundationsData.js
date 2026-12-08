export const PROGRAMMING_LANGUAGES = [
  {
    id: 'python',
    name: 'Python',
    shortLabel: 'Python',
    fileExt: '.py',
    badgeColor: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
    bestFor: 'Absolute beginners, coding interviews, AI/ML, automation',
    mentalModel: 'Reads almost like plain English. Uses indentation (4 spaces) instead of curly braces `{}`.',
    whyLearn: 'Smallest boilerplate so you can focus 100% on learning logic without fighting punctuation.',
    beginnerTip: 'Always keep spaces consistent inside `if` and `for` blocks — mixing tabs and spaces causes IndentationError.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    shortLabel: 'JS',
    fileExt: '.js',
    badgeColor: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    bestFor: 'Websites, React apps, Node.js backends & full-stack jobs',
    mentalModel: 'The language of every web browser. Uses `let`/`const` variables and `{}` blocks.',
    whyLearn: 'Instant visual feedback in any browser — one language powers both frontend and backend.',
    beginnerTip: 'Always prefer `===` (strict equality) over `==` so `"5" == 5` bugs never surprise you.',
  },
  {
    id: 'java',
    name: 'Java',
    shortLabel: 'Java',
    fileExt: '.java',
    badgeColor: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    bestFor: 'Campus placements, enterprise backends, Spring Boot, Android',
    mentalModel: 'Everything lives inside a `class`. Every variable has an explicit type like `int` or `String`.',
    whyLearn: 'Strict types catch silly mistakes early and map cleanly to Object-Oriented Programming (OOP) interviews.',
    beginnerTip: 'Use `.equals()` to compare Strings (`name.equals("Alice")`), NOT `==`.',
  },
  {
    id: 'cpp',
    name: 'C++',
    shortLabel: 'C++',
    fileExt: '.cpp',
    badgeColor: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
    bestFor: 'Competitive programming, high-speed algorithms, game engines',
    mentalModel: 'Gives you C speed plus STL tools (`vector`, `unordered_map`, `sort`) ready out of the box.',
    whyLearn: 'Teaches both memory efficiency and fast algorithmic thinking with standard library containers.',
    beginnerTip: 'Include `<vector>` / `<unordered_map>` and pass large vectors by reference (`&nums`) so they are not copied.',
  },
  {
    id: 'c',
    name: 'C',
    shortLabel: 'C',
    fileExt: '.c',
    badgeColor: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    bestFor: 'Computer science fundamentals, OS, embedded systems, college exams',
    mentalModel: 'Close to hardware. Arrays have fixed size and strings end with a null character `\\0`.',
    whyLearn: 'Once you understand loops, arrays, and pointers in C, every higher-level language feels effortless.',
    beginnerTip: 'Watch array bounds carefully (`0` to `n - 1`) and remember format specifiers (`%d` for `int`, `%s` for string).',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    shortLabel: 'TS',
    fileExt: '.ts',
    badgeColor: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
    bestFor: 'Production web apps, large React/Next.js teams, type-safe APIs',
    mentalModel: 'JavaScript + explicit type labels (`: number`, `: string`) checked before the code runs.',
    whyLearn: 'Catches typos, missing properties, and wrong argument types before users ever see them.',
    beginnerTip: 'TypeScript errors look long at first — read just the last line to see what type was expected.',
  },
  {
    id: 'go',
    name: 'Go',
    shortLabel: 'Go',
    fileExt: '.go',
    badgeColor: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300',
    bestFor: 'Cloud services, microservices, DevOps tools, high-concurrency servers',
    mentalModel: 'Minimalist & compiled. Only ONE loop keyword (`for`), fast compilation, clean error handling.',
    whyLearn: 'Clean syntax like Python combined with speed close to C/C++, loved in backend engineering.',
    beginnerTip: 'In Go there is no `while` keyword — use `for condition { ... }` instead!',
  },
  {
    id: 'csharp',
    name: 'C#',
    shortLabel: 'C#',
    fileExt: '.cs',
    badgeColor: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
    bestFor: '.NET backends, enterprise software, Windows apps & Unity games',
    mentalModel: 'Strongly typed & object-oriented with modern shortcuts (`var`, `foreach`, `Dictionary`).',
    whyLearn: 'Combines structured Java-style clarity with clean modern collections and LINQ queries.',
    beginnerTip: 'Strings are case-sensitive and methods like `Console.WriteLine` use PascalCase (Capital first letter).',
  },
  {
    id: 'sql',
    name: 'SQL',
    shortLabel: 'SQL',
    fileExt: '.sql',
    badgeColor: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    bestFor: 'Databases, backend engineers, data analysts, product & tech interviews',
    mentalModel: 'Declarative! Instead of writing step-by-step loops, you describe WHAT rows you want from tables.',
    whyLearn: 'Almost every real application stores users, orders, and scores in SQL tables.',
    beginnerTip: 'Read SQL in its true execution order: `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY`.',
  },
];

export const GENERAL_LANGUAGE_IDS = [
  'python',
  'javascript',
  'java',
  'cpp',
  'c',
  'typescript',
  'go',
  'csharp',
];

export const BEGINNER_FOUNDATIONS = [
  {
    id: 'variables',
    title: '1. Variables & Data Types',
    shortDesc: 'Giving names to values so your program can remember and update them.',
    analogy: 'Think of a variable like a labeled storage jar: the label (`age`) stays on the jar while the number inside (`21`) can change.',
    howToWrite: [
      'Pick a meaningful name (camelCase like `userScore` or snake_case like `user_score`).',
      'Choose the right kind of box: integer (`25`), decimal (`9.5`), text string (`"Maya"`), or boolean (`true`/`false`).',
      'Assign the starting value using `=` (pronounced "gets value", not math equality!).',
    ],
    whatLogic: 'Use separate variables for distinct facts (`price`, `tax`, `isPaid`). Use constants (`const` / `final`) when a value should never change.',
    whyUseIt: 'Without descriptive variables, you would repeat raw numbers everywhere (magic numbers) and couldn’t update inputs cleanly.',
    commonMistake: 'Writing `x = "5"` (text) when you want `x = 5` (number) — adding `"5" + "2"` gives `"52"` in JS/Python instead of `7`!',
    codeByLang: {
      python: {
        code: `name = "Aarav"        # String (text)
age = 20              # Integer (whole number)
gpa = 8.75            # Float (decimal)
is_ready = True       # Boolean (True / False)

age = age + 1         # Update stored value
print(name, age, gpa, is_ready)`,
        testCase: 'Output: Aarav 21 8.75 True',
      },
      javascript: {
        code: `const name = "Aarav";   // const = cannot be reassigned
let age = 20;           // let = can change later
const gpa = 8.75;       // number (integers & decimals share type)
const isReady = true;   // boolean

age = age + 1;
console.log(name, age, gpa, isReady);`,
        testCase: 'Output: Aarav 21 8.75 true',
      },
      java: {
        code: `public class Main {
  public static void main(String[] args) {
    String name = "Aarav";
    int age = 20;
    double gpa = 8.75;
    boolean isReady = true;

    age = age + 1;
    System.out.println(name + " " + age + " " + gpa + " " + isReady);
  }
}`,
        testCase: 'Output: Aarav 21 8.75 true',
      },
      cpp: {
        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string name = "Aarav";
  int age = 20;
  double gpa = 8.75;
  bool isReady = true;

  age = age + 1;
  cout << name << " " << age << " " << gpa << " " << isReady << endl;
  return 0;
}`,
        testCase: 'Output: Aarav 21 8.75 1',
      },
      c: {
        code: `#include <stdio.h>

int main() {
  char name[] = "Aarav";
  int age = 20;
  double gpa = 8.75;
  int isReady = 1; // In C, 1 = true, 0 = false

  age = age + 1;
  printf("%s %d %.2f %d\\n", name, age, gpa, isReady);
  return 0;
}`,
        testCase: 'Output: Aarav 21 8.75 1',
      },
      typescript: {
        code: `const name: string = "Aarav";
let age: number = 20;
const gpa: number = 8.75;
const isReady: boolean = true;

age = age + 1;
console.log(name, age, gpa, isReady);`,
        testCase: 'Output: Aarav 21 8.75 true',
      },
      go: {
        code: `package main
import "fmt"

func main() {
  name := "Aarav" // := declares and infers type automatically
  age := 20
  gpa := 8.75
  isReady := true

  age = age + 1
  fmt.Println(name, age, gpa, isReady)
}`,
        testCase: 'Output: Aarav 21 8.75 true',
      },
      csharp: {
        code: `using System;

class Program {
  static void Main() {
    string name = "Aarav";
    int age = 20;
    double gpa = 8.75;
    bool isReady = true;

    age = age + 1;
    Console.WriteLine($"{name} {age} {gpa} {isReady}");
  }
}`,
        testCase: 'Output: Aarav 21 8.75 True',
      },
    },
  },
  {
    id: 'operators',
    title: '2. Math & Modulo (%) Logic',
    shortDesc: 'Using division `/` and remainder `%` to split numbers and detect multiples.',
    analogy: 'Dividing 17 chocolates among 5 friends: `/` gives how many full chocolates each gets (3), while `%` gives how many are left over (2)!',
    howToWrite: [
      'Use `%` (modulo) to check divisibility: `num % 2 == 0` means even.',
      'Use `num % 10` to peel off the last digit of a number (e.g., `147 % 10 = 7`).',
      'Use integer division (`//` in Python, `/` on ints in Java/C++/C/Go/C#, `Math.floor(a / b)` in JS/TS) to chop off the last digit (`147 / 10 = 14`).',
    ],
    whatLogic: 'Whenever a problem mentions "even/odd", "divisible by 3 or 5", "wrap around like a clock", or "digits of a number", reach for `%` and integer `/`!',
    whyUseIt: 'Saves you from converting numbers into slow text strings just to check digits or cycles.',
    commonMistake: 'In JavaScript/TypeScript, `7 / 2` gives `3.5` instead of `3`! Always wrap with `Math.floor(7 / 2)` when you want whole-number division.',
    codeByLang: {
      python: {
        code: `num = 147
last_digit = num % 10     # Remainder -> 7
without_last = num // 10  # Integer division -> 14
is_even = (num % 2 == 0)  # False

print("Last:", last_digit, "Remaining:", without_last, "Even:", is_even)`,
        testCase: 'Output: Last: 7 Remaining: 14 Even: False',
      },
      javascript: {
        code: `const num = 147;
const lastDigit = num % 10;              // 7
const withoutLast = Math.floor(num / 10); // 14 (JS '/' returns 14.7)
const isEven = (num % 2 === 0);          // false

console.log("Last:", lastDigit, "Remaining:", withoutLast, "Even:", isEven);`,
        testCase: 'Output: Last: 7 Remaining: 14 Even: false',
      },
      java: {
        code: `int num = 147;
int lastDigit = num % 10;     // 7
int withoutLast = num / 10;   // int / int automatically drops decimal -> 14
boolean isEven = (num % 2 == 0);

System.out.println("Last: " + lastDigit + " Remaining: " + withoutLast + " Even: " + isEven);`,
        testCase: 'Output: Last: 7 Remaining: 14 Even: false',
      },
      cpp: {
        code: `int num = 147;
int lastDigit = num % 10;    // 7
int withoutLast = num / 10;  // 14
bool isEven = (num % 2 == 0);

cout << "Last: " << lastDigit << " Remaining: " << withoutLast << " Even: " << isEven << endl;`,
        testCase: 'Output: Last: 7 Remaining: 14 Even: 0',
      },
      c: {
        code: `int num = 147;
int lastDigit = num % 10;
int withoutLast = num / 10;
int isEven = (num % 2 == 0);

printf("Last: %d Remaining: %d Even: %d\\n", lastDigit, withoutLast, isEven);`,
        testCase: 'Output: Last: 7 Remaining: 14 Even: 0',
      },
      typescript: {
        code: `const num: number = 147;
const lastDigit: number = num % 10;
const withoutLast: number = Math.floor(num / 10);
const isEven: boolean = num % 2 === 0;

console.log("Last:", lastDigit, "Remaining:", withoutLast, "Even:", isEven);`,
        testCase: 'Output: Last: 7 Remaining: 14 Even: false',
      },
      go: {
        code: `num := 147
lastDigit := num % 10
withoutLast := num / 10 // int division in Go drops decimals -> 14
isEven := (num % 2 == 0)

fmt.Println("Last:", lastDigit, "Remaining:", withoutLast, "Even:", isEven)`,
        testCase: 'Output: Last: 7 Remaining: 14 Even: false',
      },
      csharp: {
        code: `int num = 147;
int lastDigit = num % 10;
int withoutLast = num / 10; // int division -> 14
bool isEven = (num % 2 == 0);

Console.WriteLine($"Last: {lastDigit} Remaining: {withoutLast} Even: {isEven}");`,
        testCase: 'Output: Last: 7 Remaining: 14 Even: False',
      },
    },
  },
  {
    id: 'conditions',
    title: '3. Decisions (if / else if / else)',
    shortDesc: 'Teaching your program which branch of code to run based on rules.',
    analogy: 'Like traffic lights: IF green -> drive, ELSE IF yellow -> slow down, ELSE -> stop.',
    howToWrite: [
      'Put the strictest or highest threshold FIRST (e.g., check `>= 90` before `>= 75`).',
      'Compare values using `==` / `===`, `!=`, `<`, `<=`, `>`, `>=`.',
      'Combine multiple checks with `and`/`&&` (both must be true) or `or`/`||` (either one true).',
    ],
    whatLogic: 'Use `if / else if / else` whenever mutually exclusive outcomes exist — only ONE matching branch will execute.',
    whyUseIt: 'Using three separate `if` statements instead of `if / else if` causes lower grades to overwrite higher ones or triggers multiple messages.',
    commonMistake: 'Writing `if (score >= 50)` BEFORE `if (score >= 90)` — then a score of `95` stops at the first branch and gets the wrong grade!',
    codeByLang: {
      python: {
        code: `score = 84

if score >= 90:
  grade = "A+"
elif score >= 75:
  grade = "A"
elif score >= 50:
  grade = "Pass"
else:
  grade = "Retry"

print("Result:", grade)`,
        testCase: 'Output: Result: A',
      },
      javascript: {
        code: `const score = 84;
let grade;

if (score >= 90) {
  grade = "A+";
} else if (score >= 75) {
  grade = "A";
} else if (score >= 50) {
  grade = "Pass";
} else {
  grade = "Retry";
}

console.log("Result:", grade);`,
        testCase: 'Output: Result: A',
      },
      java: {
        code: `int score = 84;
String grade;

if (score >= 90) {
  grade = "A+";
} else if (score >= 75) {
  grade = "A";
} else if (score >= 50) {
  grade = "Pass";
} else {
  grade = "Retry";
}

System.out.println("Result: " + grade);`,
        testCase: 'Output: Result: A',
      },
      cpp: {
        code: `int score = 84;
string grade;

if (score >= 90) {
  grade = "A+";
} else if (score >= 75) {
  grade = "A";
} else if (score >= 50) {
  grade = "Pass";
} else {
  grade = "Retry";
}

cout << "Result: " << grade << endl;`,
        testCase: 'Output: Result: A',
      },
      c: {
        code: `int score = 84;

if (score >= 90) {
  printf("Result: A+\\n");
} else if (score >= 75) {
  printf("Result: A\\n");
} else if (score >= 50) {
  printf("Result: Pass\\n");
} else {
  printf("Result: Retry\\n");
}`,
        testCase: 'Output: Result: A',
      },
      typescript: {
        code: `const score: number = 84;
let grade: string;

if (score >= 90) {
  grade = "A+";
} else if (score >= 75) {
  grade = "A";
} else if (score >= 50) {
  grade = "Pass";
} else {
  grade = "Retry";
}

console.log("Result:", grade);`,
        testCase: 'Output: Result: A',
      },
      go: {
        code: `score := 84
var grade string

if score >= 90 {
  grade = "A+"
} else if score >= 75 {
  grade = "A"
} else if score >= 50 {
  grade = "Pass"
} else {
  grade = "Retry"
}

fmt.Println("Result:", grade)`,
        testCase: 'Output: Result: A',
      },
      csharp: {
        code: `int score = 84;
string grade;

if (score >= 90) {
  grade = "A+";
} else if (score >= 75) {
  grade = "A";
} else if (score >= 50) {
  grade = "Pass";
} else {
  grade = "Retry";
}

Console.WriteLine("Result: " + grade);`,
        testCase: 'Output: Result: A',
      },
    },
  },
  {
    id: 'loops',
    title: '4. Loops (for vs while)',
    shortDesc: 'Knowing when to count step-by-step (`for`) vs loop until a condition flips (`while`).',
    analogy: '`for` = "Do 10 push-ups". `while` = "Keep chopping digits WHILE the number is still above 0".',
    howToWrite: [
      'Use a `for` loop when you know the start, end, or list of items (`1` to `n`, or every element of an array).',
      'Use a `while` loop when you do NOT know ahead of time how many steps it will take (e.g., dividing a number by 10 until `0`).',
      'In a `while` loop, ALWAYS update the condition variable inside the loop so it eventually stops!',
    ],
    whatLogic: 'Accumulate answers in a variable declared BEFORE the loop (`total = 0` or `count = 0`), then update inside the loop.',
    whyUseIt: 'Loops turn 1,000 repetitive lines into 3 clean lines and adapt to any input size `n`.',
    commonMistake: 'Putting `total = 0` INSIDE the loop resets your sum to zero on every single step!',
    codeByLang: {
      python: {
        code: `# FOR loop: sum numbers 1..5
total = 0
for i in range(1, 6):   # range(1, 6) visits 1, 2, 3, 4, 5
  total += i

# WHILE loop: count digits in n
n, digits = 147, 0
while n > 0:
  digits += 1
  n //= 10

print("Sum:", total, "Digits:", digits)`,
        testCase: 'Output: Sum: 15 Digits: 3',
      },
      javascript: {
        code: `// FOR loop: sum 1..5
let total = 0;
for (let i = 1; i <= 5; i++) {
  total += i;
}

// WHILE loop: count digits
let n = 147, digits = 0;
while (n > 0) {
  digits++;
  n = Math.floor(n / 10);
}

console.log("Sum:", total, "Digits:", digits);`,
        testCase: 'Output: Sum: 15 Digits: 3',
      },
      java: {
        code: `int total = 0;
for (int i = 1; i <= 5; i++) {
  total += i;
}

int n = 147, digits = 0;
while (n > 0) {
  digits++;
  n /= 10;
}

System.out.println("Sum: " + total + " Digits: " + digits);`,
        testCase: 'Output: Sum: 15 Digits: 3',
      },
      cpp: {
        code: `int total = 0;
for (int i = 1; i <= 5; i++) {
  total += i;
}

int n = 147, digits = 0;
while (n > 0) {
  digits++;
  n /= 10;
}

cout << "Sum: " << total << " Digits: " << digits << endl;`,
        testCase: 'Output: Sum: 15 Digits: 3',
      },
      c: {
        code: `int total = 0;
for (int i = 1; i <= 5; i++) {
  total += i;
}

int n = 147, digits = 0;
while (n > 0) {
  digits++;
  n /= 10;
}

printf("Sum: %d Digits: %d\\n", total, digits);`,
        testCase: 'Output: Sum: 15 Digits: 3',
      },
      typescript: {
        code: `let total: number = 0;
for (let i = 1; i <= 5; i++) {
  total += i;
}

let n: number = 147;
let digits: number = 0;
while (n > 0) {
  digits++;
  n = Math.floor(n / 10);
}

console.log("Sum:", total, "Digits:", digits);`,
        testCase: 'Output: Sum: 15 Digits: 3',
      },
      go: {
        code: `total := 0
for i := 1; i <= 5; i++ {
  total += i
}

n, digits := 147, 0
for n > 0 { // Go uses 'for' for while loops too!
  digits++
  n /= 10
}

fmt.Println("Sum:", total, "Digits:", digits)`,
        testCase: 'Output: Sum: 15 Digits: 3',
      },
      csharp: {
        code: `int total = 0;
for (int i = 1; i <= 5; i++) {
  total += i;
}

int n = 147, digits = 0;
while (n > 0) {
  digits++;
  n /= 10;
}

Console.WriteLine($"Sum: {total} Digits: {digits}");`,
        testCase: 'Output: Sum: 15 Digits: 3',
      },
    },
  },
  {
    id: 'arrays',
    title: '5. Arrays & Lists (Ordered Collections)',
    shortDesc: 'Storing a list of scores, prices, or names and looping through them by index.',
    analogy: 'Like lockers in a hallway numbered `0, 1, 2, 3...`. Notice computer science starts counting at `0`, not `1`!',
    howToWrite: [
      'Create a list/array of values: `[12, 45, 9, 30]`.',
      'First element is index `0`; last element is index `length - 1`.',
      'Loop through elements directly when you only read them, or use index `i` when you need positions (`i` and `i + 1`).',
    ],
    whatLogic: 'Use arrays whenever order matters or you need fast direct access to slot `i` (`arr[i]` takes instant `O(1)` time).',
    whyUseIt: 'Instead of `score1`, `score2`, ... `score100`, one array lets a single 3-line loop scan 1 million items effortlessly.',
    commonMistake: 'Looping `i <= arr.length` instead of `i < arr.length`! Index `arr.length` does not exist and causes `IndexOutOfBounds` / `undefined`.',
    codeByLang: {
      python: {
        code: `scores = [12, 45, 9, 30]
passed = 0

for s in scores:
  if s >= 20:
    passed += 1

print("First:", scores[0], "Passed:", passed)`,
        testCase: 'Output: First: 12 Passed: 2',
      },
      javascript: {
        code: `const scores = [12, 45, 9, 30];
let passed = 0;

for (const s of scores) {
  if (s >= 20) passed++;
}

console.log("First:", scores[0], "Passed:", passed);`,
        testCase: 'Output: First: 12 Passed: 2',
      },
      java: {
        code: `int[] scores = {12, 45, 9, 30};
int passed = 0;

for (int s : scores) {
  if (s >= 20) passed++;
}

System.out.println("First: " + scores[0] + " Passed: " + passed);`,
        testCase: 'Output: First: 12 Passed: 2',
      },
      cpp: {
        code: `vector<int> scores = {12, 45, 9, 30};
int passed = 0;

for (int s : scores) {
  if (s >= 20) passed++;
}

cout << "First: " << scores[0] << " Passed: " << passed << endl;`,
        testCase: 'Output: First: 12 Passed: 2',
      },
      c: {
        code: `int scores[] = {12, 45, 9, 30};
int n = 4, passed = 0;

for (int i = 0; i < n; i++) {
  if (scores[i] >= 20) passed++;
}

printf("First: %d Passed: %d\\n", scores[0], passed);`,
        testCase: 'Output: First: 12 Passed: 2',
      },
      typescript: {
        code: `const scores: number[] = [12, 45, 9, 30];
let passed: number = 0;

for (const s of scores) {
  if (s >= 20) passed++;
}

console.log("First:", scores[0], "Passed:", passed);`,
        testCase: 'Output: First: 12 Passed: 2',
      },
      go: {
        code: `scores := []int{12, 45, 9, 30}
passed := 0

for _, s := range scores { // _ ignores the index when only value is needed
  if s >= 20 {
    passed++
  }
}

fmt.Println("First:", scores[0], "Passed:", passed)`,
        testCase: 'Output: First: 12 Passed: 2',
      },
      csharp: {
        code: `int[] scores = { 12, 45, 9, 30 };
int passed = 0;

foreach (int s in scores) {
  if (s >= 20) passed++;
}

Console.WriteLine($"First: {scores[0]} Passed: {passed}");`,
        testCase: 'Output: First: 12 Passed: 2',
      },
    },
  },
  {
    id: 'strings',
    title: '6. Strings & Characters (Working with Text)',
    shortDesc: 'Inspecting words letter by letter, counting vowels, and normalizing case.',
    analogy: 'A String is basically a read-only row of character tiles (`"M"`, `"i"`, `"n"`, `"d"`).',
    howToWrite: [
      'Normalize case first (`.lower()` / `.toLowerCase()`) if `"A"` and `"a"` should count the same.',
      'Loop over each character in the string and check conditions (vowel check, digit check, etc.).',
      'Remember strings are immutable in Python/JS/Java/Go/C# — modifying creates a new string rather than mutating in place.',
    ],
    whatLogic: 'Walk characters left-to-right for counting/filtering, or compare characters from both ends (`left` & `right`) for palindromes.',
    whyUseIt: 'Knowing how to scan characters without slow repeated string concatenation in loops keeps your code clean and fast (`O(n)`).',
    commonMistake: 'In Java/Python/JS, doing `result = result + ch` 100,000 times inside a loop creates 100,000 temporary strings; use `StringBuilder` / array `.join()` for huge text!',
    codeByLang: {
      python: {
        code: `word = "MindBench"
vowels = 0

for ch in word.lower():
  if ch in "aeiou":
    vowels += 1

print("Vowels:", vowels)`,
        testCase: 'Output: Vowels: 2',
      },
      javascript: {
        code: `const word = "MindBench";
let vowels = 0;

for (const ch of word.toLowerCase()) {
  if ("aeiou".includes(ch)) vowels++;
}

console.log("Vowels:", vowels);`,
        testCase: 'Output: Vowels: 2',
      },
      java: {
        code: `String word = "MindBench".toLowerCase();
int vowels = 0;

for (int i = 0; i < word.length(); i++) {
  char ch = word.charAt(i);
  if ("aeiou".indexOf(ch) != -1) vowels++;
}

System.out.println("Vowels: " + vowels);`,
        testCase: 'Output: Vowels: 2',
      },
      cpp: {
        code: `string word = "MindBench";
int vowels = 0;

for (char ch : word) {
  char c = tolower(ch);
  if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') vowels++;
}

cout << "Vowels: " << vowels << endl;`,
        testCase: 'Output: Vowels: 2',
      },
      c: {
        code: `#include <ctype.h>
char word[] = "MindBench";
int vowels = 0;

for (int i = 0; word[i] != '\\0'; i++) {
  char c = tolower(word[i]);
  if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') vowels++;
}

printf("Vowels: %d\\n", vowels);`,
        testCase: 'Output: Vowels: 2',
      },
      typescript: {
        code: `const word: string = "MindBench";
let vowels: number = 0;

for (const ch of word.toLowerCase()) {
  if ("aeiou".includes(ch)) vowels++;
}

console.log("Vowels:", vowels);`,
        testCase: 'Output: Vowels: 2',
      },
      go: {
        code: `import "strings"

word := strings.ToLower("MindBench")
vowels := 0

for _, ch := range word {
  if strings.ContainsRune("aeiou", ch) {
    vowels++
  }
}

fmt.Println("Vowels:", vowels)`,
        testCase: 'Output: Vowels: 2',
      },
      csharp: {
        code: `string word = "MindBench".ToLower();
int vowels = 0;

foreach (char ch in word) {
  if ("aeiou".Contains(ch)) vowels++;
}

Console.WriteLine("Vowels: " + vowels);`,
        testCase: 'Output: Vowels: 2',
      },
    },
  },
  {
    id: 'functions',
    title: '7. Functions (Reusable Logic Blocks)',
    shortDesc: 'Packaging a piece of logic with inputs (parameters) and an output (`return`).',
    analogy: 'Like a blender: put fruit in (parameters), press blend (function body), get juice out (`return` value).',
    howToWrite: [
      'Give the function a verb name describing what it does (`calculateDiscount`, `isPrime`).',
      'Accept inputs inside `(...)` instead of hardcoding values inside.',
      'Use `return` to send the computed answer back — do NOT just `print` inside helper functions if the caller needs the result!',
    ],
    whatLogic: 'Whenever you copy-paste the same 4 lines twice, or want one clear responsibility ("check if prime"), wrap it in a function.',
    whyUseIt: 'Makes big intimidating problems small: solve one helper function at a time and test it independently.',
    commonMistake: 'Writing `print(ans)` instead of `return ans` — callers then receive `None`/`undefined` when trying to use the result!',
    codeByLang: {
      python: {
        code: `def apply_discount(price, percent):
  return price - (price * percent / 100)

final_price = apply_discount(1000, 15)
print("Pay:", final_price)`,
        testCase: 'Output: Pay: 850.0',
      },
      javascript: {
        code: `function applyDiscount(price, percent) {
  return price - (price * percent) / 100;
}

const finalPrice = applyDiscount(1000, 15);
console.log("Pay:", finalPrice);`,
        testCase: 'Output: Pay: 850',
      },
      java: {
        code: `static double applyDiscount(double price, double percent) {
  return price - (price * percent) / 100.0;
}

public static void main(String[] args) {
  double finalPrice = applyDiscount(1000, 15);
  System.out.println("Pay: " + finalPrice);
}`,
        testCase: 'Output: Pay: 850.0',
      },
      cpp: {
        code: `double applyDiscount(double price, double percent) {
  return price - (price * percent) / 100.0;
}

int main() {
  double finalPrice = applyDiscount(1000, 15);
  cout << "Pay: " << finalPrice << endl;
}`,
        testCase: 'Output: Pay: 850',
      },
      c: {
        code: `double applyDiscount(double price, double percent) {
  return price - (price * percent) / 100.0;
}

int main() {
  double finalPrice = applyDiscount(1000, 15);
  printf("Pay: %.1f\\n", finalPrice);
}`,
        testCase: 'Output: Pay: 850.0',
      },
      typescript: {
        code: `function applyDiscount(price: number, percent: number): number {
  return price - (price * percent) / 100;
}

const finalPrice = applyDiscount(1000, 15);
console.log("Pay:", finalPrice);`,
        testCase: 'Output: Pay: 850',
      },
      go: {
        code: `func applyDiscount(price float64, percent float64) float64 {
  return price - (price*percent)/100
}

func main() {
  finalPrice := applyDiscount(1000, 15)
  fmt.Println("Pay:", finalPrice)
}`,
        testCase: 'Output: Pay: 850',
      },
      csharp: {
        code: `static double ApplyDiscount(double price, double percent) {
  return price - (price * percent) / 100.0;
}

static void Main() {
  double finalPrice = ApplyDiscount(1000, 15);
  Console.WriteLine("Pay: " + finalPrice);
}`,
        testCase: 'Output: Pay: 850',
      },
    },
  },
  {
    id: 'hashmaps',
    title: '8. Hash Maps / Dictionaries (Instant Lookup)',
    shortDesc: 'Mapping keys -> values (or counting frequencies) in O(1) instant speed.',
    analogy: 'Like a phone contact list: you jump straight to `"Maya"` in 1 step instead of reading 5,000 names from top to bottom.',
    howToWrite: [
      'Create an empty map (`{}` in Python, `new Map()` in JS, `HashMap` in Java, `unordered_map` in C++, `map` in Go, `Dictionary` in C#).',
      'To count how many times each item appears: look up current count (default `0`), add `1`, save it back.',
      'Look up any key in `O(1)` time without writing another loop!',
    ],
    whatLogic: 'Use a Hash Map whenever you ask: "Have I seen this before?" or "How many times does each element appear?".',
    whyUseIt: 'Turns slow nested `for` loops (`O(n²)` = 10 billion steps for 100k items) into single-pass `O(n)` solutions (~0.01 seconds!).',
    commonMistake: 'Trying to access `counts[key]` before checking if `key` exists yet (throws `KeyError` in Python or `null` crash in Java/C#). Always default missing keys to `0`!',
    codeByLang: {
      python: {
        code: `items = ["apple", "banana", "apple", "tea"]
freq = {}

for item in items:
  freq[item] = freq.get(item, 0) + 1

print("Apples:", freq.get("apple", 0))`,
        testCase: 'Output: Apples: 2',
      },
      javascript: {
        code: `const items = ["apple", "banana", "apple", "tea"];
const freq = new Map();

for (const item of items) {
  freq.set(item, (freq.get(item) || 0) + 1);
}

console.log("Apples:", freq.get("apple") || 0);`,
        testCase: 'Output: Apples: 2',
      },
      java: {
        code: `String[] items = {"apple", "banana", "apple", "tea"};
HashMap<String, Integer> freq = new HashMap<>();

for (String item : items) {
  freq.put(item, freq.getOrDefault(item, 0) + 1);
}

System.out.println("Apples: " + freq.getOrDefault("apple", 0));`,
        testCase: 'Output: Apples: 2',
      },
      cpp: {
        code: `vector<string> items = {"apple", "banana", "apple", "tea"};
unordered_map<string, int> freq; // defaults new keys to 0 automatically!

for (const string& item : items) {
  freq[item]++;
}

cout << "Apples: " << freq["apple"] << endl;`,
        testCase: 'Output: Apples: 2',
      },
      c: {
        code: `// C has no built-in HashMap, so for fixed integers/letters (a-z) we use a frequency array!
char word[] = "banana";
int freq[26] = {0}; // 26 boxes initialized to 0

for (int i = 0; word[i] != '\\0'; i++) {
  freq[word[i] - 'a']++; // 'a'->0, 'b'->1, 'n'->13
}

printf("Count of a: %d\\n", freq['a' - 'a']);`,
        testCase: 'Output: Count of a: 3',
      },
      typescript: {
        code: `const items: string[] = ["apple", "banana", "apple", "tea"];
const freq = new Map<string, number>();

for (const item of items) {
  freq.set(item, (freq.get(item) ?? 0) + 1);
}

console.log("Apples:", freq.get("apple") ?? 0);`,
        testCase: 'Output: Apples: 2',
      },
      go: {
        code: `items := []string{"apple", "banana", "apple", "tea"}
freq := make(map[string]int) // Go maps automatically return 0 for missing ints!

for _, item := range items {
  freq[item]++
}

fmt.Println("Apples:", freq["apple"])`,
        testCase: 'Output: Apples: 2',
      },
      csharp: {
        code: `string[] items = { "apple", "banana", "apple", "tea" };
var freq = new Dictionary<string, int>();

foreach (string item in items) {
  freq[item] = freq.GetValueOrDefault(item, 0) + 1;
}

Console.WriteLine("Apples: " + freq.GetValueOrDefault("apple", 0));`,
        testCase: 'Output: Apples: 2',
      },
    },
  },
];

export const SQL_BEGINNER_TRACK = {
  executionOrder: [
    { step: 1, clause: 'FROM / JOIN', role: 'Pick and combine the tables first.' },
    { step: 2, clause: 'WHERE', role: 'Throw away individual rows that do not match.' },
    { step: 3, clause: 'GROUP BY', role: 'Put matching rows into buckets (e.g., per department).' },
    { step: 4, clause: 'HAVING', role: 'Keep only buckets whose summary matches (e.g., COUNT(*) > 5).' },
    { step: 5, clause: 'SELECT', role: 'Pick columns & compute aggregates/window functions.' },
    { step: 6, clause: 'ORDER BY / LIMIT', role: 'Sort the final result and take top rows.' },
  ],
  lessons: [
    {
      id: 'sql-select-where',
      title: '1. Filtering Rows (SELECT, FROM, WHERE)',
      whatLogic: 'Think: "Which table (`FROM`), which filter (`WHERE`), and which columns (`SELECT`)?"',
      whyUseIt: 'Filtering inside SQL transfers only matching rows instead of pulling millions of rows into Python/JS.',
      howToWrite: [
        'Start by thinking `FROM employees` (the source table).',
        'Add `WHERE salary >= 60000 AND department = \'Tech\'` to narrow down rows.',
        'Sort results nicely with `ORDER BY salary DESC` and `LIMIT 5`.',
      ],
      commonMistake: 'Writing `WHERE bonus = NULL`! Nothing equals `NULL` in SQL — always write `WHERE bonus IS NULL`.',
      code: `SELECT name, department, salary
FROM employees
WHERE department = 'Engineering' AND salary >= 70000
ORDER BY salary DESC
LIMIT 5;`,
      testCase: 'Returns top 5 Engineering employees earning >= 70,000 sorted highest first.',
    },
    {
      id: 'sql-groupby-having',
      title: '2. Grouping & Summaries (GROUP BY vs HAVING)',
      whatLogic: 'Use `WHERE` BEFORE grouping (to filter people), and `HAVING` AFTER grouping (to filter whole departments).',
      whyUseIt: 'Interviewers ask `WHERE` vs `HAVING` constantly! `WHERE` cannot see `COUNT(*)` or `AVG()`, while `HAVING` can.',
      howToWrite: [
        'Decide what each output row represents — put that column in `GROUP BY` (e.g., `GROUP BY department`).',
        'Use aggregate math on each bucket (`COUNT(*)`, `AVG(salary)`, `MAX(salary)`).',
        'Put conditions on those aggregates in `HAVING AVG(salary) > 80000`.',
      ],
      commonMistake: 'Selecting a non-grouped column (like `SELECT name, department, COUNT(*) ... GROUP BY department`) — SQL does not know which `name` inside the bucket to show!',
      code: `SELECT department,
       COUNT(*) AS staff_count,
       ROUND(AVG(salary), 0) AS avg_salary
FROM employees
WHERE is_active = 1
GROUP BY department
HAVING COUNT(*) >= 3
ORDER BY avg_salary DESC;`,
      testCase: 'Filters active staff first -> buckets by department -> keeps departments with 3+ people.',
    },
    {
      id: 'sql-joins',
      title: '3. Combining Tables (INNER JOIN vs LEFT JOIN)',
      whatLogic: 'Use `INNER JOIN` when both sides must match. Use `LEFT JOIN` when you must KEEP every row from the left table (even if right side has 0 matches).',
      whyUseIt: 'Beginners lose customers with zero orders when they accidentally use `INNER JOIN` instead of `LEFT JOIN`!',
      howToWrite: [
        'Identify the shared key column between the two tables (usually `customers.id = orders.customer_id`).',
        'Give short table aliases (`c` and `o`) so conditions stay readable.',
        'Pick `LEFT JOIN` if the question asks for "all customers including those with 0 orders".',
      ],
      commonMistake: 'Putting a `WHERE o.status = \'PAID\'` condition on a `LEFT JOIN` silently turns it back into an `INNER JOIN` because unmatched `NULL` rows fail `WHERE`!',
      code: `SELECT c.name, COUNT(o.id) AS total_orders
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
GROUP BY c.id, c.name
ORDER BY total_orders DESC;`,
      testCase: 'Shows ALL customers — those without orders show total_orders = 0.',
    },
    {
      id: 'sql-window',
      title: '4. Top N Per Group (Window Functions: DENSE_RANK)',
      whatLogic: 'When you need rankings WITHOUT collapsing rows into one row per group, use `OVER (PARTITION BY ... ORDER BY ...)`.',
      whyUseIt: 'Finding "2nd highest salary in each department" is messy with self-joins — `DENSE_RANK()` solves it in 4 clean lines.',
      howToWrite: [
        'Use `PARTITION BY department` to restart numbering per department.',
        'Use `ORDER BY salary DESC` to rank highest = 1.',
        'Pick `DENSE_RANK()` when ties should share the same rank without skipping `2` (use `ROW_NUMBER()` if you want strictly unique `1, 2, 3`).',
      ],
      commonMistake: 'Trying to write `WHERE DENSE_RANK() OVER (...) = 1` directly! Put the window query inside a CTE (`WITH ranked AS (...)`) and filter in the outer `SELECT`.',
      code: `WITH ranked_salaries AS (
  SELECT name,
         department,
         salary,
         DENSE_RANK() OVER (
           PARTITION BY department
           ORDER BY salary DESC
         ) AS rnk
  FROM employees
)
SELECT name, department, salary
FROM ranked_salaries
WHERE rnk <= 2;`,
      testCase: 'Returns top 2 highest-paid salaries inside EVERY department cleanly.',
    },
  ],
};
