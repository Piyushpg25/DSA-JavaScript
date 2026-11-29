
# Dry Run

## What is a Dry Run?

A dry run is the manual execution of code step by step
to track variable values, conditions and program flow.

## Why is it useful?

- Understand code execution.
- Track variable changes.
- Find logical errors.
- Practice explaining code in interviews.

## Dry Run Steps

1. Track each variable.
2. Check conditions at every iteration.
3. Record variable updates.
4. Track loop termination.
5. Identify the final output.

## Example: Find Maximum

Input:
[5, 3, 8, 2]

Initially:
max = arr[0] = 5

| i | arr[i] | max before | Condition | max after |
| - | ------ | ---------- | --------- | --------- |
| 1 | 3      | 5          | False     | 5         |
| 2 | 8      | 5          | True      | 8         |
| 3 | 2      | 8          | False     | 8         |

Output:
8
