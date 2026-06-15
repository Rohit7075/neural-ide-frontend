export const LANG_PISTON = {
  python: 'python',
  javascript: 'javascript',
  java: 'java',
  cpp: 'c++',
  go: 'go',
  rust: 'rust',
  typescript: 'typescript',
}

export const LANG_MONACO = {
  python: 'python',
  javascript: 'javascript',
  java: 'java',
  cpp: 'cpp',
  go: 'go',
  rust: 'rust',
  typescript: 'typescript',
}

export const LANG_VERSION = {
  python: '3.10.0',
  javascript: '18.15.0',
  java: '15.0.2',
  'c++': '10.2.0',
  go: '1.16.2',
  rust: '1.50.0',
  typescript: '5.0.3',
}

export const LANG_LABEL = {
  python: 'Python 3.10',
  javascript: 'JavaScript ES2023',
  java: 'Java 15',
  cpp: 'C++ 17',
  go: 'Go 1.16',
  rust: 'Rust 1.50',
  typescript: 'TypeScript 5',
}

export const SAMPLES = {
  python: `# Fibonacci with memoization
def fibonacci(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    result = fibonacci(n-1, memo) + fibonacci(n-2, memo)
    memo[n] = result
    return result

# Find first 10 primes (naive - can be optimized)
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True

primes = [x for x in range(2, 100) if is_prime(x)][:10]
print("First 10 primes:", primes)
print("Fibonacci(10):", fibonacci(10))

class Stack:
    def __init__(self):
        self.items = []
    def push(self, item):
        self.items.append(item)
    def pop(self):
        return self.items.pop() if self.items else None
    def peek(self):
        return self.items[-1] if self.items else None

s = Stack()
for i in [5, 3, 8, 1, 9]:
    s.push(i)
print("Stack peek:", s.peek())
print("Popped:", s.pop())
`,

  javascript: `// Async data fetching simulation
const delay = ms => new Promise(res => setTimeout(res, ms));

async function fetchUserData(userId) {
  await delay(50);
  return { id: userId, name: 'User ' + userId, score: Math.random() * 100 };
}

async function main() {
  const users = await Promise.all([1, 2, 3].map(fetchUserData));
  console.log('Users fetched:', users.length);

  const sorted = users.sort((a, b) => b.score - a.score);
  sorted.forEach(u => console.log(\`\${u.name}: \${u.score.toFixed(2)}\`));

  const total = sorted.reduce((sum, u) => sum + u.score, 0);
  console.log('Total score:', total.toFixed(2));
}

main().catch(console.error);
`,

  java: `public class Main {
    static void bubbleSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }
    }

    public static void main(String[] args) {
        int[] arr = {64, 34, 25, 12, 22, 11, 90};
        System.out.print("Before: ");
        for (int x : arr) System.out.print(x + " ");

        bubbleSort(arr);
        System.out.print("\\nAfter:  ");
        for (int x : arr) System.out.print(x + " ");
        System.out.println();
    }
}
`,

  cpp: `#include <iostream>
#include <vector>
#include <algorithm>

int partition(std::vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            std::swap(arr[i], arr[j]);
        }
    }
    std::swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(std::vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

int main() {
    std::vector<int> arr = {10, 7, 8, 9, 1, 5};
    quickSort(arr, 0, arr.size() - 1);
    std::cout << "Sorted: ";
    for (int x : arr) std::cout << x << " ";
    std::cout << std::endl;
    return 0;
}
`,

  go: `package main

import "fmt"

func mergeSort(arr []int) []int {
    if len(arr) <= 1 {
        return arr
    }
    mid := len(arr) / 2
    left := mergeSort(arr[:mid])
    right := mergeSort(arr[mid:])
    return merge(left, right)
}

func merge(l, r []int) []int {
    result := []int{}
    i, j := 0, 0
    for i < len(l) && j < len(r) {
        if l[i] < r[j] {
            result = append(result, l[i])
            i++
        } else {
            result = append(result, r[j])
            j++
        }
    }
    result = append(result, l[i:]...)
    result = append(result, r[j:]...)
    return result
}

func main() {
    arr := []int{38, 27, 43, 3, 9, 82, 10}
    sorted := mergeSort(arr)
    fmt.Println("Sorted:", sorted)
}
`,

  rust: `fn fibonacci(n: u64) -> u64 {
    match n {
        0 => 0,
        1 => 1,
        _ => {
            let (mut a, mut b) = (0u64, 1u64);
            for _ in 2..=n {
                let c = a + b;
                a = b;
                b = c;
            }
            b
        }
    }
}

fn is_prime(n: u64) -> bool {
    if n < 2 { return false; }
    if n == 2 { return true; }
    if n % 2 == 0 { return false; }
    let mut i = 3;
    while i * i <= n {
        if n % i == 0 { return false; }
        i += 2;
    }
    true
}

fn main() {
    print!("Fibonacci: ");
    for i in 0..10 { print!("{} ", fibonacci(i)); }
    println!();

    let primes: Vec<u64> = (2..50).filter(|&x| is_prime(x)).collect();
    println!("Primes <50: {:?}", primes);
}
`,

  typescript: `interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
}

class UserService {
  private users: User[] = [];

  addUser(user: User): void {
    this.users.push(user);
  }

  findByRole(role: User['role']): User[] {
    return this.users.filter(u => u.role === role);
  }

  getStats(): Record<string, number> {
    return this.users.reduce((acc, u) => {
      acc[u.role] = (acc[u.role] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }
}

const service = new UserService();
service.addUser({ id: 1, name: 'Alice', email: 'a@x.com', role: 'admin' });
service.addUser({ id: 2, name: 'Bob',   email: 'b@x.com', role: 'user'  });
service.addUser({ id: 3, name: 'Carol', email: 'c@x.com', role: 'user'  });

console.log('Admins:', service.findByRole('admin').map(u => u.name));
console.log('Stats:', service.getStats());
`,
}
