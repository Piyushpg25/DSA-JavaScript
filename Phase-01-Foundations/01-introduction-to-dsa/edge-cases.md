
# Edge Cases

## What is an Edge Case?

An edge case is a special or boundary input situation
that may expose errors in a solution.

## Why Test Edge Cases?

- Find bugs.
- Test boundary conditions.
- Improve solution reliability.
- Avoid incorrect results.

## Common Edge Cases

1. Minimum input size.
2. Empty input, if allowed.
3. Single element.
4. Duplicate values.
5. Negative values.
6. Already sorted input.
7. Reverse sorted input.
8. Maximum input size.

## Example: Find Maximum

Normal Input:
[5, 3, 8, 2]
Output: 8

Single Element:
[7]
Output: 7

Duplicate Elements:
[5, 5, 5]
Output: 5

Negative Elements:
[-8, -3, -10, -1]
Output: -1


| Test Case        | Array                 | Expected Output |
| ---------------- | --------------------- | --------------: |
| Normal           | `[8, 3, 12, 1, 6]`  |           `1` |
| All same         | `[5, 5, 5, 5]`      |           `5` |
| Zero present     | `[5, 0, 3, 2]`      |           `0` |
| Negative numbers | `[-8, -3, -10, -1]` |         `-10` |

## Important

Always consider edge cases according to the
problem's constraints.
