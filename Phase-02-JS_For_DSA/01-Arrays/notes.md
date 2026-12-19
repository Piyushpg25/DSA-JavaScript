
# JavaScript Arrays – DSA Notes

## 1. What is an Array?

An array is a data structure used to store multiple values in a single variable.

Example:

```javascript
let arr = [10, 20, 30, 40, 50];
```

## 2. Array Indexing

- Array indexing starts from 0.
- First element has index 0.
- Second element has index 1.
- Last element index = arr.length - 1.

Example:

```javascript
let arr = [10, 20, 30, 40, 50];

console.log(arr[0]); // 10
console.log(arr[2]); // 30
console.log(arr[4]); // 50
```

## 3. Array Length

The length property returns the total number of elements.

```javascript
let arr = [10, 20, 30, 40, 50];

console.log(arr.length); // 5
```

## 4. Array Traversal

Visiting every element of an array one by one is called array traversal.

```javascript
let arr = [10, 20, 30, 40];

for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}
```

Time Complexity: O(n)

## 5. Array Update

We can update an element using its index.

```javascript
let arr = [10, 20, 30, 40];

arr[2] = 100;

console.log(arr);
```

Output:

```text
[10, 20, 100, 40]
```

Time Complexity: O(1)

## 6. Array Insertion

Insertion means adding a new element to an array.

### push()

Adds an element at the end.

```javascript
let arr = [10, 20, 30];

arr.push(40);

console.log(arr);
```

Output: [10, 20, 30, 40]

Time Complexity: O(1) amortized

### unshift()

Adds an element at the beginning.

```javascript
let arr = [10, 20, 30];

arr.unshift(5);

console.log(arr);
```

Output: [5, 10, 20, 30]

Time Complexity: O(n)

Reason: Existing elements need to shift to the right.

## 7. Array Deletion

Deletion means removing an element from an array.

### pop()

Removes the last element.

```javascript
let arr = [10, 20, 30, 40];

arr.pop();

console.log(arr);
```

Output: [10, 20, 30]

Time Complexity: O(1)

### shift()

Removes the first element.

```javascript
let arr = [10, 20, 30, 40];

arr.shift();

console.log(arr);
```

Output: [20, 30, 40]

Time Complexity: O(n)

Reason: Remaining elements need to shift to the left.

## 8. Array Operations Complexity

| Operation             | Method             | Time Complexity |
| --------------------- | ------------------ | --------------- |
| Access                | arr[index]         | O(1)            |
| Update                | arr[index] = value | O(1)            |
| Traversal             | for loop           | O(n)            |
| Search                | Linear Search      | O(n)            |
| Insert at end         | push()             | O(1) amortized  |
| Insert at beginning   | unshift()          | O(n)            |
| Delete from end       | pop()              | O(1)            |
| Delete from beginning | shift()            | O(n)            |

## 9. Important Points

1. JavaScript arrays use zero-based indexing.
2. Array length gives the total number of elements.
3. Direct index access takes O(1) time.
4. Traversal takes O(n) time.
5. push() adds an element at the end.
6. pop() removes the last element.
7. unshift() adds an element at the beginning.
8. shift() removes the first element.
9. Beginning insertion and deletion generally take O(n) because elements need to shift.

## 10. Final Summary

Arrays are one of the most important data structures in DSA.

Understanding indexing, traversal, insertion, deletion, updating and their time complexities is essential before solving array-based DSA problems.
