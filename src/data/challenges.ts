/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CodingChallenge } from '../types';

export const CODING_CHALLENGES: CodingChallenge[] = [
  // --- EASY PROBLEMS (1 to 12) ---
  {
    id: 'easy-1',
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Arrays & Hash Maps',
    description: `Given an array of integers \`nums\` and an integer \`target\`, return *indices of the two numbers such that they add up to \`target\`*.

You may assume that each input would have ***exactly* one solution**, and you may not use the *same* element twice.

You can return the answer in any order.`,
    constraints: [
      '2 <= nums.length <= 10^3',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.'
    ],
    starterCode: {
      javascript: `function twoSum(nums, target) {
    // Write your code here
    
}`,
      typescript: `function twoSum(nums: number[], target: number): number[] {
    // Write your code here
    return [];
}`,
      python: `def two_sum(nums, target):
    # Write your code here
    pass`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your code here
        return new int[]{};
    }
}`,
      go: `func twoSum(nums []int, target int) []int {
    // Write your code here
    return []int{}
}`
    },
    testCases: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' }
    ]
  },
  {
    id: 'easy-2',
    title: 'Reverse String',
    difficulty: 'Easy',
    category: 'Strings',
    description: `Write a function that reverses a string. The input string is given as an array of characters \`s\`.

You must do this by modifying the input array in-place with O(1) extra memory.`,
    constraints: [
      '1 <= s.length <= 10^4',
      's[i] is a printable ascii character.'
    ],
    starterCode: {
      javascript: `function reverseString(s) {
    // Write your code here
    
}`,
      typescript: `function reverseString(s: string[]): void {
    // Write your code here
    
}`,
      python: `def reverse_string(s):
    # Write your code here (modify in place)
    pass`,
      java: `class Solution {
    public void reverseString(char[] s) {
        // Write your code here
    }
}`,
      go: `func reverseString(s []byte) {
    // Write your code here
}`
    },
    testCases: [
      { input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]' },
      { input: 's = ["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]' }
    ]
  },
  {
    id: 'easy-3',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    category: 'Stacks & Queues',
    description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
    constraints: [
      '1 <= s.length <= 10^4',
      's consists of parentheses symbols only.'
    ],
    starterCode: {
      javascript: `function isValid(s) {
    // Write your code here
    
}`,
      typescript: `function isValid(s: string): boolean {
    // Write your code here
    return false;
}`,
      python: `def is_valid(s):
    # Write your code here
    pass`,
      java: `class Solution {
    public boolean isValid(String s) {
        // Write your code here
        return false;
    }
}`,
      go: `func isValid(s string) bool {
    // Write your code here
    return false;
}`
    },
    testCases: [
      { input: 's = "()"', output: 'true' },
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' }
    ]
  },
  {
    id: 'easy-4',
    title: 'Merge Two Sorted Lists',
    difficulty: 'Easy',
    category: 'Linked Lists',
    description: `You are given the heads of two sorted linked lists \`list1\` and \`list2\`.

Merge the two lists into one **sorted** list. The list should be made by splicing together the nodes of the first two lists.

Return *the head of the merged linked list*.`,
    constraints: [
      'The number of nodes in both lists is in the range [0, 50].',
      '-100 <= Node.val <= 100',
      'Both list1 and list2 are sorted in non-decreasing order.'
    ],
    starterCode: {
      javascript: `// ListNode is defined as: function ListNode(val, next) { this.val = val; this.next = next || null; }
function mergeTwoLists(list1, list2) {
    // Write your code here
    
}`,
      typescript: `// class ListNode { val: number; next: ListNode | null; constructor(val?: number, next?: ListNode | null) { this.val = val ?? 0; this.next = next ?? null; } }
function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {
    // Write your code here
    return null;
}`,
      python: `# class ListNode: def __init__(self, val=0, next=None): self.val = val, self.next = next
def merge_two_lists(list1, list2):
    # Write your code here
    pass`,
      java: `// public class ListNode { int val; ListNode next; ListNode() {} ListNode(int val) { this.val = val; } }
class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        // Write your code here
        return null;
    }
}`,
      go: `// type ListNode struct { Val int, Next *ListNode }
func mergeTwoLists(list1 *ListNode, list2 *ListNode) *ListNode {
    // Write your code here
    return nil
}`
    },
    testCases: [
      { input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]' },
      { input: 'list1 = [], list2 = []', output: '[]' }
    ]
  },
  {
    id: 'easy-5',
    title: 'Maximum Depth of Binary Tree',
    difficulty: 'Easy',
    category: 'Trees',
    description: `Given the root of a binary tree, return *its maximum depth*.

A binary tree's **maximum depth** is the number of nodes along the longest path from the root node down to the farthest leaf node.`,
    constraints: [
      'The number of nodes in the tree is in the range [0, 10^4].',
      '-100 <= Node.val <= 100'
    ],
    starterCode: {
      javascript: `// TreeNode definition: function TreeNode(val, left, right) { this.val = val; this.left = left; this.right = right; }
function maxDepth(root) {
    // Write your code here
    
}`,
      typescript: `// class TreeNode { val: number; left: TreeNode | null; right: TreeNode | null; }
function maxDepth(root: TreeNode | null): number {
    // Write your code here
    return 0;
}`,
      python: `# class TreeNode: def __init__(self, val=0, left=None, right=None): self.val, self.left, self.right = val, left, right
def max_depth(root):
    # Write your code here
    pass`,
      java: `// public class TreeNode { int val; TreeNode left; TreeNode right; }
class Solution {
    public int maxDepth(TreeNode root) {
        // Write your code here
        return 0;
    }
}`,
      go: `// type TreeNode struct { Val int, Left *TreeNode, Right *TreeNode }
func maxDepth(root *TreeNode) int {
    // Write your code here
    return 0
}`
    },
    testCases: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '3' },
      { input: 'root = [1,null,2]', output: '2' }
    ]
  },
  {
    id: 'easy-6',
    title: 'Fibonacci Number',
    difficulty: 'Easy',
    category: 'Recursion',
    description: `The Fibonacci numbers, commonly denoted \`F(n)\` form a sequence, called the Fibonacci sequence, such that each number is the sum of the two preceding ones, starting from 0 and 1. That is:
* \`F(0) = 0\`, \`F(1) = 1\`
* \`F(n) = F(n - 1) + F(n - 2)\`, for \`n > 1\`.

Given \`n\`, calculate \`F(n)\`. Solve it using an elegant recursive, memoized, or iterative strategy.`,
    constraints: [
      '0 <= n <= 30'
    ],
    starterCode: {
      javascript: `function fib(n) {
    // Write your code here
    
}`,
      typescript: `function fib(n: number): number {
    // Write your code here
    return 0;
}`,
      python: `def fib(n):
    # Write your code here
    pass`,
      java: `class Solution {
    public int fib(int n) {
        // Write your code here
        return 0;
    }
}`,
      go: `func fib(n int) int {
    // Write your code here
    return 0
}`
    },
    testCases: [
      { input: 'n = 2', output: '1' },
      { input: 'n = 3', output: '2' },
      { input: 'n = 4', output: '3' }
    ]
  },
  {
    id: 'easy-7',
    title: 'Binary Search',
    difficulty: 'Easy',
    category: 'Sorting & Searching',
    description: `Given an array of integers \`nums\` which is sorted in ascending order, and an integer \`target\`, write a function to search \`target\` in \`nums\`. If \`target\` exists, then return its index. Otherwise, return \`-1\`.

You must write an algorithm with \`O(log n)\` runtime complexity.`,
    constraints: [
      '1 <= nums.length <= 10^4',
      '-10^4 < nums[i], target < 10^4',
      'All the integers in nums are unique.',
      'nums is sorted in ascending order.'
    ],
    starterCode: {
      javascript: `function search(nums, target) {
    // Write your code here
    
}`,
      typescript: `function search(nums: number[], target: number): number {
    // Write your code here
    return -1;
}`,
      python: `def search(nums, target):
    # Write your code here
    pass`,
      java: `class Solution {
    public int search(int[] nums, int target) {
        // Write your code here
        return -1;
    }
}`,
      go: `func search(nums []int, target int) int {
    // Write your code here
    return -1
}`
    },
    testCases: [
      { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4' },
      { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1' }
    ]
  },
  {
    id: 'easy-8',
    title: 'Single Number',
    difficulty: 'Easy',
    category: 'Arrays & Hash Maps',
    description: `Given a **non-empty** array of integers \`nums\`, every element appears *twice* except for one. Find that single one.

You must implement a solution with a linear runtime complexity and use only constant extra space \`O(1)\`.`,
    constraints: [
      '1 <= nums.length <= 3 * 10^4',
      '-3 * 10^4 <= nums[i] <= 3 * 10^4',
      'Each element in the array appears twice except for one element which appears only once.'
    ],
    starterCode: {
      javascript: `function singleNumber(nums) {
    // Write your code here
    
}`,
      typescript: `function singleNumber(nums: number[]): number {
    // Write your code here
    return 0;
}`,
      python: `def single_number(nums):
    # Write your code here
    pass`,
      java: `class Solution {
    public int singleNumber(int[] nums) {
        // Write your code here
        return 0;
    }
}`,
      go: `func singleNumber(nums []int) int {
    // Write your code here
    return 0
}`
    },
    testCases: [
      { input: 'nums = [2,2,1]', output: '1' },
      { input: 'nums = [4,1,2,1,2]', output: '4' }
    ]
  },
  {
    id: 'easy-9',
    title: 'Queue Using Stacks',
    difficulty: 'Easy',
    category: 'Stacks & Queues',
    description: `Implement a first in first out (FIFO) queue using only two stacks. The implemented queue should support all the functions of a normal queue (\`push\`, \`peek\`, \`pop\`, and \`empty\`).

Implement the \`MyQueue\` class:
* \`void push(int x)\` Pushes element x to the back of the queue.
* \`int pop()\` Removes the element from the front of the queue and returns it.
* \`int peek()\` Returns the element at the front of the queue.
* \`boolean empty()\` Returns true if the queue is empty, false otherwise.`,
    constraints: [
      '1 <= x <= 9',
      'At most 100 calls will be made to push, pop, peek, and empty.',
      'All the calls to pop and peek are valid.'
    ],
    starterCode: {
      javascript: `class MyQueue {
    constructor() {
        this.s1 = [];
        this.s2 = [];
    }
    push(x) {}
    pop() {}
    peek() {}
    empty() {}
}`,
      typescript: `class MyQueue {
    private s1: number[] = [];
    private s2: number[] = [];
    push(x: number): void {}
    pop(): number { return 0; }
    peek(): number { return 0; }
    empty(): boolean { return true; }
}`,
      python: `class MyQueue:
    def __init__(self):
        self.s1 = []
        self.s2 = []
    def push(self, x: int) -> None:
        pass
    def pop(self) -> int:
        pass
    def peek(self) -> int:
        pass
    def empty(self) -> bool:
        pass`,
      java: `class MyQueue {
    public MyQueue() {}
    public void push(int x) {}
    public int pop() { return 0; }
    public int peek() { return 0; }
    public boolean empty() { return true; }
}`,
      go: `type MyQueue struct {
    // Define struct fields
}
func Constructor() MyQueue {
    return MyQueue{}
}
func (this *MyQueue) Push(x int) {}
func (this *MyQueue) Pop() int { return 0 }
func (this *MyQueue) Peek() int { return 0 }
func (this *MyQueue) Empty() bool { return true }`
    },
    testCases: [
      { input: 'MyQueue q; q.push(1); q.push(2); q.peek(); q.pop(); q.empty();', output: 'peek -> 1, pop -> 1, empty -> false' }
    ]
  },
  {
    id: 'easy-10',
    title: 'Encapsulate a Bank Account',
    difficulty: 'Easy',
    category: 'Object-Oriented Programming',
    description: `Create a simple OOP class to represent a \`BankAccount\`. 

Features required:
1. Private mutable double value named \`balance\`.
2. Public method \`deposit(amount)\` that adds to the balance and returns the new balance. If \`amount <= 0\`, do nothing and return the unchanged balance.
3. Public method \`withdraw(amount)\` that subtracts from the balance if there are sufficient funds and returns \`true\` (success). If funds are insufficient or \`amount <= 0\`, return \`false\`.
4. Public method \`getBalance()\` to retrieve current balance.`,
    constraints: [
      'Account balance cannot drop below 0.',
      'Should demonstrate encapsulation by hiding state variables.'
    ],
    starterCode: {
      javascript: `class BankAccount {
    constructor(initialBalance) {
        this._balance = initialBalance; // emulate private
    }
    deposit(amount) {}
    withdraw(amount) {}
    getBalance() {}
}`,
      typescript: `class BankAccount {
    private balance: number;
    constructor(initialBalance: number) {
        this.balance = initialBalance;
    }
    deposit(amount: number): number { return 0; }
    withdraw(amount: number): boolean { return false; }
    getBalance(): number { return this.balance; }
}`,
      python: `class BankAccount:
    def __init__(self, initial_balance: float):
        self.__balance = initial_balance
    def deposit(self, amount: float) -> float:
        pass
    def withdraw(self, amount: float) -> bool:
        pass
    def get_balance(self) -> float:
        pass`,
      java: `public class BankAccount {
    private double balance;
    public BankAccount(double initialBalance) {
        this.balance = initialBalance;
    }
    public double deposit(double amount) { return 0.0; }
    public boolean withdraw(double amount) { return false; }
    public double getBalance() { return balance; }
}`,
      go: `type BankAccount struct {
    balance float64
}
func NewBankAccount(balance float64) *BankAccount { return &BankAccount{balance} }
func (b *BankAccount) Deposit(amount float64) float64 { return 0.0 }
func (b *BankAccount) Withdraw(amount float64) bool { return false }
func (b *BankAccount) GetBalance() float64 { return b.balance }`
    },
    testCases: [
      { input: 'Initial balance 100, deposit(50), withdraw(30), withdraw(200)', output: 'deposit -> 150, withdraw(30) -> true, withdraw(200) -> false' }
    ]
  },
  {
    id: 'easy-11',
    title: 'Book Storage Manager',
    difficulty: 'Easy',
    category: 'Object-Oriented Programming',
    description: `Design a Book Storage Management class named \`Library\`.

Features required:
1. Store an internal list of books (where each book has: \`id\`, \`title\`, \`author\`).
2. Method \`addBook(book)\`: Add a book to the library stock.
3. Method \`findBooksByAuthor(author)\`: Returns list of book titles written by the specified author. Case-insensitive.`,
    constraints: [
      'Each book in the stock should have a unique ID.',
      'Avoid returning elements that duplicate existing references where not requested.'
    ],
    starterCode: {
      javascript: `class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {}
    findBooksByAuthor(author) {}
}`,
      typescript: `interface Book { id: string; title: string; author: string; }
class Library {
    private books: Book[] = [];
    addBook(book: Book): void {}
    findBooksByAuthor(author: string): string[] { return []; }
}`,
      python: `class Book:
    def __init__(self, book_id, title, author):
        self.id = book_id
        self.title = title
        self.author = author

class Library:
    def __init__(self):
        self.books = []
    def add_book(self, book: Book) -> None:
        pass
    def find_books_by_author(self, author: str) -> list:
        pass`,
      java: `import java.util.*;
class Book { String id; String title; String author; }
public class Library {
    private List<Book> books = new ArrayList<>();
    public void addBook(Book book) {}
    public List<String> findBooksByAuthor(String author) { return null; }
}`,
      go: `type Book struct { ID, Title, Author string }
type Library struct { books []Book }
func (l *Library) AddBook(b Book) {}
func (l *Library) FindBooksByAuthor(author string) []string { return nil }`
    },
    testCases: [
      { input: 'Add ("1", "Designing Data-Intensive Applications", "Martin Kleppmann"), searching Martin', output: '["Designing Data-Intensive Applications"]' }
    ]
  },
  {
    id: 'easy-12',
    title: 'Fetch Mock Users Client',
    difficulty: 'Easy',
    category: 'APIs & Databases',
    description: `Write a simulator callback or mock client method named \`fetchUsersActiveCount()\` that communicates with an API endpoint \`"https://api.mock/users"\`.

The API endpoint responds with standard mock JSON format:
\`\`\`json
{
  "users": [
    {"id": 1, "name": "Alice", "active": true},
    {"id": 2, "name": "Bob", "active": false},
    {"id": 3, "name": "Charlie", "active": true}
  ]
}
\`\`\`

The client method needs to send a standard mock GET request, parse the returned JSON string or response, filter users who are active, and return the integer count of active users.`,
    constraints: [
      'Simulate parsing JSON responses with precision.',
      'Must handle standard properties gracefully.'
    ],
    starterCode: {
      javascript: `async function fetchUsersActiveCount() {
    // Mock fetch/API call, parse JSON, filter where active is true
    
}`,
      typescript: `async function fetchUsersActiveCount(): Promise<number> {
    // Mock API call to https://api.mock/users
    return 0;
}`,
      python: `import json
def fetch_users_active_count():
    # Write client API simulator
    pass`,
      java: `class Solution {
    public int fetchUsersActiveCount() {
        // Return simulated active count
        return 0;
    }
}`,
      go: `func fetchUsersActiveCount() int {
    return 0
}`
    },
    testCases: [
      { input: 'No inputs', output: '2' }
    ]
  },

  // --- MEDIUM PROBLEMS (13 to 26) ---
  {
    id: 'medium-13',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    category: 'Strings',
    description: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.`,
    constraints: [
      '0 <= s.length <= 5 * 10^4',
      's consists of English letters, digits, symbols and spaces.'
    ],
    starterCode: {
      javascript: `function lengthOfLongestSubstring(s) {
    // Write your code here
    
}`,
      typescript: `function lengthOfLongestSubstring(s: string): number {
    // Write your code here
    return 0;
}`,
      python: `def length_of_longest_substring(s):
    # Write your code here
    pass`,
      java: `class Solution {
    public int lengthOfLongestSubstring(String s) {
        // Write your code here
        return 0;
    }
}`,
      go: `func lengthOfLongestSubstring(s string) int {
    // Write your code here
    return 0
}`
    },
    testCases: [
      { input: 's = "abcabcbb"', output: '3' },
      { input: 's = "bbbbb"', output: '1' },
      { input: 's = "pwwkew"', output: '3' }
    ]
  },
  {
    id: 'medium-14',
    title: 'Container With Most Water',
    difficulty: 'Medium',
    category: 'Arrays & Two Pointers',
    description: `You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the \`i\`-th line are \`(i, 0)\` and \`(i, height[i])\`.

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return *the maximum amount of water a container can store*.

Notice that you may not slant the container.`,
    constraints: [
      'n == height.length',
      '2 <= n <= 10^5',
      '0 <= height[i] <= 10^4'
    ],
    starterCode: {
      javascript: `function maxArea(height) {
    // Write your code here
    
}`,
      typescript: `function maxArea(height: number[]): number {
    // Write your code here
    return 0;
}`,
      python: `def max_area(height):
    # Write your code here
    pass`,
      java: `class Solution {
    public int maxArea(int[] height) {
        // Write your code here
        return 0;
    }
}`,
      go: `func maxArea(height []int) int {
    // Write your code here
    return 0
}`
    },
    testCases: [
      { input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49' },
      { input: 'height = [1,1]', output: '1' }
    ]
  },
  {
    id: 'medium-15',
    title: '3Sum',
    difficulty: 'Medium',
    category: 'Arrays & Two Pointers',
    description: `Given an integer array nums, return all the triplets \`[nums[i], nums[j], nums[k]]\` such that \`i != j\`, \`i != k\`, and \`j != k\`, and \`nums[i] + nums[j] + nums[k] == 0\`.

Notice that the solution set must not contain duplicate triplets.`,
    constraints: [
      '3 <= nums.length <= 10^3',
      '-10^5 <= nums[i] <= 10^5'
    ],
    starterCode: {
      javascript: `function threeSum(nums) {
    // Write your code here
    
}`,
      typescript: `function threeSum(nums: number[]): number[][] {
    // Write your code here
    return [];
}`,
      python: `def three_sum(nums):
    # Write your code here
    pass`,
      java: `import java.util.*;
class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        // Write your code here
        return new ArrayList<>();
    }
}`,
      go: `func threeSum(nums []int) [][]int {
    // Write your code here
    return [][]int{}
}`
    },
    testCases: [
      { input: 'nums = [-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]' },
      { input: 'nums = [0,1,1]', output: '[]' }
    ]
  },
  {
    id: 'medium-16',
    title: 'Group Anagrams',
    difficulty: 'Medium',
    category: 'Hash Maps',
    description: `Given an array of strings \`strs\`, group the anagrams together. You can return the answer in any order.

An **Anagram** is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.`,
    constraints: [
      '1 <= strs.length <= 10^4',
      '0 <= strs[i].length <= 100',
      'strs[i] consists of lowercase English letters.'
    ],
    starterCode: {
      javascript: `function groupAnagrams(strs) {
    // Write your code here
    
}`,
      typescript: `function groupAnagrams(strs: string[]): string[][] {
    // Write your code here
    return [];
}`,
      python: `def group_anagrams(strs):
    # Write your code here
    pass`,
      java: `import java.util.*;
class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        // Write your code here
        return new ArrayList<>();
    }
}`,
      go: `func groupAnagrams(strs []string) [][]string {
    // Write your code here
    return [][]string{}
}`
    },
    testCases: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' },
      { input: 'strs = [""]', output: '[[""]]' }
    ]
  },
  {
    id: 'medium-17',
    title: 'Remove Nth Node From End of List',
    difficulty: 'Medium',
    category: 'Linked Lists',
    description: `Given the head of a linked list, remove the \`n\`-th node from the end of the list and return its head.`,
    constraints: [
      'The number of nodes in the list is sz.',
      '1 <= sz <= 30',
      '0 <= Node.val <= 100',
      '1 <= n <= sz'
    ],
    starterCode: {
      javascript: `function removeNthFromEnd(head, n) {
    // Write your code here
    
}`,
      typescript: `// class ListNode { val: number; next: ListNode | null; }
function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
    // Write your code here
    return null;
}`,
      python: `def remove_nth_from_end(head, n):
    # Write your code here
    pass`,
      java: `class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        // Write your code here
        return null;
    }
}`,
      go: `func removeNthFromEnd(head *ListNode, n int) *ListNode {
    // Write your code here
    return nil
}`
    },
    testCases: [
      { input: 'head = [1,2,3,4,5], n = 2', output: '[1,2,3,5]' },
      { input: 'head = [1], n = 1', output: '[]' }
    ]
  },
  {
    id: 'medium-18',
    title: 'Binary Tree Level Order Traversal',
    difficulty: 'Medium',
    category: 'Trees',
    description: `Given the root of a binary tree, return *the level order traversal of its nodes\' values*. (i.e., from left to right, level by level).`,
    constraints: [
      'The number of nodes in the tree is in the range [0, 2000].',
      '-1000 <= Node.val <= 1000'
    ],
    starterCode: {
      javascript: `function levelOrder(root) {
    // Write your code here
    
}`,
      typescript: `// class TreeNode { val: number; left: TreeNode | null; right: TreeNode | null; }
function levelOrder(root: TreeNode | null): number[][] {
    // Write your code here
    return [];
}`,
      python: `def level_order(root):
    # Write your code here
    pass`,
      java: `import java.util.*;
class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        // Write your code here
        return new ArrayList<>();
    }
}`,
      go: `func levelOrder(root *TreeNode) [][]int {
    // Write your code here
    return [][]int{}
}`
    },
    testCases: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]' }
    ]
  },
  {
    id: 'medium-19',
    title: 'Clone Graph',
    difficulty: 'Medium',
    category: 'Graphs',
    description: `Given a reference of a node in a connected undirected graph.

Return a **deep copy** (clone) of the graph.

Each node in the graph contains a value (\`int\`) and a list (\`List[Node]\`) of its neighbors.`,
    constraints: [
      'The number of nodes in the graph is between 0 and 100.',
      '1 <= Node.val <= 100',
      'The Graph is connected and all nodes can be visited starting from the given node.'
    ],
    starterCode: {
      javascript: `// function Node(val, neighbors) { this.val = val; this.neighbors = neighbors || []; }
function cloneGraph(node) {
    // Write your code here
    
}`,
      typescript: `// class Node { val: number; neighbors: Node[]; }
function cloneGraph(node: Node | null): Node | null {
    // Write your code here
    return null;
}`,
      python: `def clone_graph(node):
    # Write your code here
    pass`,
      java: `// class Node { public int val; public List<Node> neighbors; }
class Solution {
    public Node cloneGraph(Node node) {
        // Write your code here
        return null;
    }
}`,
      go: `// type Node struct { Val int, Neighbors []*Node }
func cloneGraph(node *Node) *Node {
    return nil
}`
    },
    testCases: [
      { input: 'adjList = [[2,4],[1,3],[2,4],[1,3]]', output: '[[2,4],[1,3],[2,4],[1,3]] (Deep cloned schema)' }
    ]
  },
  {
    id: 'medium-20',
    title: 'Number of Islands',
    difficulty: 'Medium',
    category: 'Graphs & BFS/DFS',
    description: `Given an \`m x n\` 2D binary grid \`grid\` which represents a map of \`1\`s (land) and \`0\`s (water), return *the number of islands*.

An **island** is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.`,
    constraints: [
      'm == grid.length',
      'n == grid[i].length',
      '1 <= m, n <= 300',
      'grid[i][j] is \'0\' or \'1\'.'
    ],
    starterCode: {
      javascript: `function numIslands(grid) {
    // Write your code here
    
}`,
      typescript: `function numIslands(grid: string[][]): number {
    // Write your code here
    return 0;
}`,
      python: `def num_islands(grid):
    # Write your code here
    pass`,
      java: `class Solution {
    public int numIslands(char[][] grid) {
        // Write your code here
        return 0;
    }
}`,
      go: `func numIslands(grid [][]byte) int {
    // Write your code here
    return 0
}`
    },
    testCases: [
      { input: 'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]', output: '3' }
    ]
  },
  {
    id: 'medium-21',
    title: 'Generate Parentheses',
    difficulty: 'Medium',
    category: 'Recursion & Backtracking',
    description: `Given \`n\` pairs of parentheses, write a function to *generate all combinations of well-formed parentheses*.`,
    constraints: [
      '1 <= n <= 8'
    ],
    starterCode: {
      javascript: `function generateParenthesis(n) {
    // Write your code here
    
}`,
      typescript: `function generateParenthesis(n: number): string[] {
    // Write your code here
    return [];
}`,
      python: `def generate_parenthesis(n):
    # Write your code here
    pass`,
      java: `import java.util.*;
class Solution {
    public List<String> generateParenthesis(int n) {
        // Write your code here
        return new ArrayList<>();
    }
}`,
      go: `func generateParenthesis(n int) []string {
    // Write your code here
    return []string{}
}`
    },
    testCases: [
      { input: 'n = 3', output: '["((()))","(()())","(())()","()(())","()()()"]' },
      { input: 'n = 1', output: '["()"]' }
    ]
  },
  {
    id: 'medium-22',
    title: 'Longest Palindromic Substring',
    difficulty: 'Medium',
    category: 'Dynamic Programming / String',
    description: `Given a string \`s\`, return *the longest palindromic substring* in \`s\`.`,
    constraints: [
      '1 <= s.length <= 1000',
      's consists of only digits and English letters.'
    ],
    starterCode: {
      javascript: `function longestPalindrome(s) {
    // Write your code here
    
}`,
      typescript: `function longestPalindrome(s: string): string {
    // Write your code here
    return "";
}`,
      python: `def longest_palindrome(s):
    # Write your code here
    pass`,
      java: `class Solution {
    public String longestPalindrome(String s) {
        // Write your code here
        return "";
    }
}`,
      go: `func longestPalindrome(s string) string {
    // Write your code here
    return ""
}`
    },
    testCases: [
      { input: 's = "babad"', output: '"bab" or "aba"' },
      { input: 's = "cbbd"', output: '"bb"' }
    ]
  },
  {
    id: 'medium-23',
    title: 'Search in Rotated Sorted Array',
    difficulty: 'Medium',
    category: 'Sorting & Searching',
    description: `There is an integer array \`nums\` sorted in ascending order (with **distinct** values).

Prior to being passed to your function, \`nums\` is **possibly rotated** at an unknown pivot index \`k\` (\`1 <= k < nums.length\`) such that the resulting array is \`[nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]]\` (**0-indexed**). For example, \`[0,1,2,4,5,6,7]\` might be rotated at pivot index \`3\` and become \`[4,5,6,7,0,1,2]\`.

Given the array \`nums\` **after** the possible rotation and an integer \`target\`, return *the index of \`target\` if it is in \`nums\`, or \`-1\` if it is not in \`nums\`*.

You must write an algorithm with \`O(log n)\` runtime complexity.`,
    constraints: [
      '1 <= nums.length <= 5000',
      '-10^4 <= nums[i] <= 10^4',
      'All values of nums are unique.',
      'nums is an ascending array that is possibly rotated.',
      '-10^4 <= target <= 10^4'
    ],
    starterCode: {
      javascript: `function search(nums, target) {
    // Write your code here
    
}`,
      typescript: `function search(nums: number[], target: number): number {
    // Write your code here
    return -1;
}`,
      python: `def search(nums, target):
    # Write your code here
    pass`,
      java: `class Solution {
    public int search(int[] nums, int target) {
        // Write your code here
        return -1;
    }
}`,
      go: `func search(nums []int, target int) int {
    // Write your code here
    return -1
}`
    },
    testCases: [
      { input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4' },
      { input: 'nums = [4,5,6,7,0,1,2], target = 3', output: '-1' }
    ]
  },
  {
    id: 'medium-24',
    title: 'E-Commerce Schema Orders Query',
    difficulty: 'Medium',
    category: 'APIs & Databases',
    description: `Write a SQL query corresponding to an e-commerce schema containing tables: 
* \`users (id, name, join_date)\`
* \`orders (id, user_id, order_date, total_amount)\`

Write a query that retrieves a table containing user \`id\`, user \`name\`, and \`total_spent\` (the sum of all order amounts) for users who joined in the year 2024. Return them ordered by \`total_spent\` in descending order. Users with no orders should have a total spent of 0.`,
    constraints: [
      'Handle NULL spent values properly using COALESCE.',
      'Filter based on join_date matching 2024.'
    ],
    starterCode: {
      javascript: `-- Return the SQL query string
SELECT 
    -- Write your query here`,
      typescript: `// Provide query as string block
const sqlQuery = \`
SELECT 
    -- Write your query here
\`;`,
      python: `sql_query = """
SELECT 
    # Write your query here
"""`,
      java: `// Class representing your query text
class Solution {
    public String getOrdersQuery() {
        return "SELECT ...";
    }
}`,
      go: `const ordersQuery = "SELECT ..."`
    },
    testCases: [
      { input: 'Database contains tables users, orders', output: 'Columns: id, name, total_spent. Rows ordered descending.' }
    ]
  },
  {
    id: 'medium-25',
    title: 'Design an LRU Cache',
    difficulty: 'Medium',
    category: 'Object-Oriented Programming & Hash Maps',
    description: `Design a data structure that follows the constraints of a Least Recently Used (LRU) Cache.

Implement the \`LRUCache\` class:
* \`LRUCache(int capacity)\` Initialize the LRU cache with **positive** size capacity.
* \`int get(int key)\` Return the value of the \`key\` if the key exists, otherwise return \`-1\`.
* \`void put(int key, int value)\` Update the value of the \`key\` if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity from this operation, **evict** the least recently used key.

The functions \`get\` and \`put\` must each run in \`O(1)\` average time complexity.`,
    constraints: [
      '1 <= capacity <= 3000',
      '0 <= key <= 10^4',
      '0 <= value <= 10^5',
      'At most 2 * 10^5 calls will be made to get and put.'
    ],
    starterCode: {
      javascript: `class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
    }
    get(key) {}
    put(key, value) {}
}`,
      typescript: `class LRUCache {
    private capacity: number;
    constructor(capacity: number) {
        this.capacity = capacity;
    }
    get(key: number): number { return -1; }
    put(key: number, value: number): void {}
}`,
      python: `class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
    def get(self, key: int) -> int:
        pass
    def put(self, key: int, value: int) -> None:
        pass`,
      java: `class LRUCache {
    public LRUCache(int capacity) {}
    public int get(int key) { return -1; }
    public void put(int key, int value) {}
}`,
      go: `type LRUCache struct { capacity int }
func Constructor(capacity int) LRUCache { return LRUCache{capacity} }
func (this *LRUCache) Get(key int) int { return -1 }
func (this *LRUCache) Put(key int, value int) {}`
    },
    testCases: [
      { input: 'LRUCache cache = new LRUCache(2); cache.put(1,1); cache.put(2,2); cache.get(1); cache.put(3,3); cache.get(2)', output: 'get(1) -> 1, put(3) -> evict 2, get(2) -> -1' }
    ]
  },
  {
    id: 'medium-26',
    title: 'Express Product API Endpoint',
    difficulty: 'Medium',
    category: 'APIs & Databases',
    description: `Build an Express API route handler for product management.

Implement a GET route \`/api/products\` that receives query parameters:
* \`category\` (optional)
* \`minPrice\` (optional, e.g., \`minPrice=10\`)

It should search an in-memory array \`products\` and return the filtered list of products as a JSON array. If products contain no matching records, return an empty array with standard \`200 OK\` response. Handle cases where parameters might be invalid or undefined.`,
    constraints: [
      'Express request and response paradigm.',
      'Filter logic supporting price validation.'
    ],
    starterCode: {
      javascript: `// Express handler format
const products = [
    { id: 1, name: "Laptop", category: "tech", price: 999 },
    { id: 2, name: "Shirt", category: "fashion", price: 25 },
    { id: 3, name: "Mouse", category: "tech", price: 15 }
];
function productsApi(req, res) {
    // Write Express endpoint logic here
    
}`,
      typescript: `// Express Handler type
import { Request, Response } from 'express';
const products = [
    { id: 1, name: "Laptop", category: "tech", price: 999 },
    { id: 2, name: "Shirt", category: "fashion", price: 25 },
    { id: 3, name: "Mouse", category: "tech", price: 15 }
];
function productsApi(req: Request, res: Response): void {
    // Write Express endpoint logic here
    
}`,
      python: `products = [
    {"id": 1, "name": "Laptop", "category": "tech", "price": 999},
    {"id": 2, "name": "Shirt", "category": "fashion", "price": 25},
    {"id": 3, "name": "Mouse", "category": "tech", "price": 15}
]
def products_api(request):
    # Simulate API response
    pass`,
      java: `// Endpoint handling in Java Spring
import java.util.*;
public class ProductController {
    public List<Map<String, Object>> getProducts(String category, Double minPrice) {
        return null;
    }
}`,
      go: `// Gin or standard net/http handler
func getProducts(w http.ResponseWriter, r *http.Request) {}`
    },
    testCases: [
      { input: 'No query parameters', output: 'Array of all 3 products returned with HTTP 200' },
      { input: 'category="tech" & minPrice=50', output: 'Laptop returned (Mouse omitted because of price)' }
    ]
  },

  // --- HARD PROBLEMS (27 to 30) ---
  {
    id: 'hard-27',
    title: 'Merge K Sorted Lists',
    difficulty: 'Hard',
    category: 'Linked Lists',
    description: `You are given an array of \`k\` linked-lists \`lists\`, each linked-list is sorted in ascending order.

*Merge all the linked-lists into one sorted linked-list and return it.*`,
    constraints: [
      'k == lists.length',
      '0 <= k <= 10^4',
      '0 <= lists[i].length <= 500',
      '-10^4 <= lists[i][j] <= 10^4',
      'lists[i] is sorted in ascending order.',
      'The sum of lists[i].length will not exceed 10^4.'
    ],
    starterCode: {
      javascript: `function mergeKLists(lists) {
    // Write your code here
    
}`,
      typescript: `// class ListNode { val: number; next: ListNode | null; }
function mergeKLists(lists: (ListNode | null)[]): ListNode | null {
    // Write your code here
    return null;
}`,
      python: `def merge_k_lists(lists):
    # Write your code here
    pass`,
      java: `class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        // Write your code here
        return null;
    }
}`,
      go: `func mergeKLists(lists []*ListNode) *ListNode {
    // Write your code here
    return nil
}`
    },
    testCases: [
      { input: 'lists = [[1,4,5],[1,3,4],[2,6]]', output: '[1,1,2,3,4,4,5,6]' },
      { input: 'lists = []', output: '[]' }
    ]
  },
  {
    id: 'hard-28',
    title: 'Binary Tree Maximum Path Sum',
    difficulty: 'Hard',
    category: 'Trees & Recursion',
    description: `A **path** in a binary tree is a sequence of nodes where each pair of adjacent nodes in the sequence has an edge connecting them. A node can only appear in the sequence **at most once**. Note that the path does not need to pass through the root.

The **path sum** of a path is the sum of the node's values in the path.

Given the root of a binary tree, return *the maximum path sum of any non-empty path*.`,
    constraints: [
      'The number of nodes in the tree is in the range [1, 3 * 10^4].',
      '-1000 <= Node.val <= 1000'
    ],
    starterCode: {
      javascript: `function maxPathSum(root) {
    // Write your code here
    
}`,
      typescript: `// class TreeNode { val: number; left: TreeNode | null; right: TreeNode | null; }
function maxPathSum(root: TreeNode | null): number {
    // Write your code here
    return 0;
}`,
      python: `def max_path_sum(root):
    # Write your code here
    pass`,
      java: `class Solution {
    public int maxPathSum(TreeNode root) {
        // Write your code here
        return 0;
    }
}`,
      go: `func maxPathSum(root *TreeNode) int {
    // Write your code here
    return 0
}`
    },
    testCases: [
      { input: 'root = [1,2,3]', output: '6' },
      { input: 'root = [-10,9,20,null,null,15,7]', output: '42' }
    ]
  },
  {
    id: 'hard-29',
    title: 'Edit Distance',
    difficulty: 'Hard',
    category: 'Dynamic Programming',
    description: `Given two strings \`word1\` and \`word2\`, return *the minimum number of operations required to convert \`word1\` to \`word2\`*.

You have the following three operations permitted on a word:
1. Insert a character
2. Delete a character
3. Replace a character`,
    constraints: [
      '0 <= word1.length, word2.length <= 500',
      'word1 and word2 consist of lowercase English letters.'
    ],
    starterCode: {
      javascript: `function minDistance(word1, word2) {
    // Write your code here
    
}`,
      typescript: `function minDistance(word1: string, word2: string): number {
    // Write your code here
    return 0;
}`,
      python: `def min_distance(word1, word2):
    # Write your code here
    pass`,
      java: `class Solution {
    public int minDistance(String word1, String word2) {
        // Write your code here
        return 0;
    }
}`,
      go: `func minDistance(word1 string, word2 string) int {
    // Write your code here
    return 0
}`
    },
    testCases: [
      { input: 'word1 = "horse", word2 = "ros"', output: '3' },
      { input: 'word1 = "intention", word2 = "execution"', output: '5' }
    ]
  },
  {
    id: 'hard-30',
    title: 'Word Ladder',
    difficulty: 'Hard',
    category: 'Graphs & BFS',
    description: `A **transformation sequence** from word \`beginWord\` to word \`endWord\` using a dictionary \`wordList\` is a sequence of words \`beginWord -> s1 -> s2 -> ... -> sk\` such that:
1. Every adjacent pair of words differs by a single character.
2. Every \`si\` for \`1 <= i <= k\` is in \`wordList\`. Note that \`beginWord\` does not need to be in \`wordList\`.
3. \`sk == endWord\`

Given two words, \`beginWord\` and \`endWord\`, and a dictionary \`wordList\`, return *the **number of words** in the **shortest transformation sequence** from \`beginWord\` to \`endWord\`, or \`0\` if no such sequence exists.*`,
    constraints: [
      '1 <= beginWord.length <= 10',
      'endWord.length == beginWord.length',
      '1 <= wordList.length <= 5000',
      'wordList[i].length == beginWord.length',
      'beginWord, endWord, and wordList[i] consist of lowercase English letters.',
      'beginWord != endWord',
      'All the words in wordList are unique.'
    ],
    starterCode: {
      javascript: `function ladderLength(beginWord, endWord, wordList) {
    // Write your code here
    
}`,
      typescript: `function ladderLength(beginWord: string, endWord: string, wordList: string[]): number {
    // Write your code here
    return 0;
}`,
      python: `def ladder_length(beginWord, endWord, wordList):
    # Write your code here
    pass`,
      java: `import java.util.*;
class Solution {
    public int ladderLength(String beginWord, String endWord, List<String> wordList) {
        // Write your code here
        return 0;
    }
}`,
      go: `func ladderLength(beginWord string, endWord string, wordList []string) int {
    // Write your code here
    return 0
}`
    },
    testCases: [
      { input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]', output: '5' },
      { input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]', output: '0' }
    ]
  }
];
