
# Space Complexity

## 1. What is Space Complexity?

Space Complexity tells us how much memory an algorithm uses while solving a problem.

It depends on the input size and the extra memory required by the algorithm.

## 2. Input Space vs Auxiliary Space

### Input Space

Memory used to store the input provided to the function.

Example:

```javascript
function findMax(arr) {
    // arr is input space
}
```

### Auxiliary Space

Extra memory used by an algorithm apart from the input.

Example:

```javascript
function findMax(arr) {
    let max = arr[0];
    return max;
}
```

Here, `max` is auxiliary space.

## 3. O(1) Auxiliary Space

When an algorithm uses a fixed amount of extra memory, its auxiliary space is O(1).

Example:

```javascript
function findMax(arr) {
    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}
```

Time Complexity: O(n)

Auxiliary Space: O(1)

Reason: Only a fixed number of variables are used.

## 4. O(n) Auxiliary Space

When extra memory grows with input size, auxiliary space is O(n).

Example:

```javascript
function copyArray(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        result.push(arr[i]);
    }

    return result;
}
```

Time Complexity: O(n)

Auxiliary Space: O(n)

Reason: A new array is created to store n elements.

## 5. Loop vs Recursion Space

### Loop

```javascript
function countLoop(n) {
    for (let i = n; i > 0; i--) {
        console.log(i);
    }
}
```

Auxiliary Space: O(1)

Reason: Fixed extra variables are used.

### Recursion

```javascript
function countRecursion(n) {
    if (n === 0) return;

    console.log(n);
    countRecursion(n - 1);
}
```

Auxiliary Space: O(n)

Reason: Each recursive call creates a stack frame in the call stack.

## 6. Recursion Call Stack

Every recursive function call requires memory in the call stack.

Example:

```javascript
function printNumbers(n) {
    if (n === 0) return;

    console.log(n);
    printNumbers(n - 1);
}

printNumbers(5);
```

Calls:

- printNumbers(5)
- printNumbers(4)
- printNumbers(3)
- printNumbers(2)
- printNumbers(1)
- printNumbers(0)

Total calls: 6

Maximum simultaneous stack frames: 6

Auxiliary Space: O(n)

## 7. In-place Algorithm

An in-place algorithm modifies the original input instead of creating another data structure proportional to the input size.

Example:

```javascript
function reverseArray(arr) {
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        let temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;

        left++;
        right--;
    }

    return arr;
}
```

Time Complexity: O(n)

Auxiliary Space: O(1)

Reason: The original array is modified, and only a fixed number of extra variables are used.

## 8. Important Comparison

| Operation               | Time Complexity | Auxiliary Space |
| ----------------------- | --------------- | --------------- |
| Find Maximum            | O(n)            | O(1)            |
| Copy Array              | O(n)            | O(n)            |
| Loop Counting           | O(n)            | O(1)            |
| Recursive Counting      | O(n)            | O(n)            |
| Reverse Array In-place  | O(n)            | O(1)            |
| Reverse Using New Array | O(n)            | O(n)            |

## 9. Important Points to Remember

1. Input Space is memory used for input data.
2. Auxiliary Space is extra memory used by an algorithm.
3. Fixed extra variables generally mean O(1) auxiliary space.
4. An extra array proportional to input size means O(n) auxiliary space.
5. Recursion uses call stack memory.
6. In-place algorithms generally use O(1) auxiliary space, though some algorithms use O(log n).
7. Time Complexity measures operations, while Space Complexity measures memory usage.

## 10. Final Summary

Space Complexity helps us understand how much memory an algorithm needs.

When solving DSA problems, we should consider both Time Complexity and Auxiliary Space to write efficient solutions.
