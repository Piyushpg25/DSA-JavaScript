
# Brute Force vs Optimized Approach

## Brute Force

Brute force is a straightforward approach to solve a problem
without initially focusing on optimization.

## Optimized Approach

An optimized approach tries to reduce unnecessary operations,
time or memory usage.

## Problem: Detect Duplicates

Input:
[4, 7, 2, 7, 9]

Output:
true

## Brute Force

Compare each element with the elements after it
to check whether a duplicate exists.

## Optimized Approach

Use a Set to track previously seen elements.

## Comparison

| Brute Force                 | Optimized                          |
| --------------------------- | ---------------------------------- |
| Direct approach             | Improved approach                  |
| May perform more operations | May reduce operations              |
| Often simpler to understand | May use additional data structures |

## Problem-Solving Process

1. Understand the problem.
2. Analyze an example.
3. Build a brute force solution.
4. Identify limitations.
5. Try to optimize.
6. Compare complexity.
7. Test the solution.


## Problem: Search for a Target

Input:
[10, 25, 7, 18, 40]

Target:
18

Output:
true

Approach:

1. Traverse the array.
2. Compare each element with the target.
3. If a match is found, return true.
4. If no match is found after traversal, return false.

A single loop is sufficient because each element
is compared with only one target.
