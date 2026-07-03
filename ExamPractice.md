# Java Exam Practice - Complete Solutions

---

## 一、选择题 (Multiple Choice Questions)

### Question 11: Array Declaration

**Question**: Which statement correctly declares and initializes an array of 4 integers?

A) `int[] arr = new int[4];`  
B) `int arr[] = {1,2,3};`  
C) `int[4] arr = new int[];`  
D) Both A and B are correct (but B has only 3 elements)

**Answer**: A

**Explanation**:

- **A**: Creates an array of 4 integers, all initialized to 0. This is correct.
- **B**: Creates an array with only 3 elements (1, 2, 3), not 4. The question asks for exactly 4 integers.
- **C**: Invalid syntax. In Java, the size must come after `new int[]`, not before the variable name.
- **D**: Incorrect because B does not have 4 elements.

**Exam Tip**: Remember array syntax rules: `new int[size]` allocates space for `size` elements. The `{...}` initializer must match the declared size.

---

### Question 12: Assignment vs Comparison

**Question**: What is the programming output?

```java
int x = 10;
if (x = 5) {
    System.out.println("Hello");
} else {
    System.out.println("World");
}
```

A) Hello  
B) World  
C) Compilation error  
D) No output

**Answer**: C

**Explanation**:
The condition `x = 5` is an **assignment operation** (`=`), not a comparison (`==`). In Java, you cannot use an `int` value directly in an `if` condition—it requires a `boolean` value. This causes a compilation error: `incompatible types: int cannot be converted to boolean`.

**Exam Tip**: Always use `==` for comparison and `=` for assignment. This is a very common exam trap!

---

### Question 13: While Loop Execution

**Question**: How many times does the following loop execute?

```java
int i = 0;
while (i < 5) {
    System.out.println(i);
    i += 2;
}
```

A) 5  
B) 4  
C) 2  
D) 3

**Answer**: D

**Explanation**:

- Initial: `i = 0` → condition `0 < 5` → **execute** (1st time) → `i = 2`
- `i = 2` → condition `2 < 5` → **execute** (2nd time) → `i = 4`
- `i = 4` → condition `4 < 5` → **execute** (3rd time) → `i = 6`
- `i = 6` → condition `6 < 5` → false, loop ends

Total: 3 executions.

**Exam Tip**: Trace through loop iterations step by step: note the initial value, condition, and update rule.

---

### Question 14: Floating-Point Literals

**Question**: Which of the following is a valid declaration of a floating-point literal in Java?

A) `float f = 5.0;`  
B) `float f = 5.0f;`  
C) `double d = 5;`  
D) Both B and C

**Answer**: D

**Explanation**:

- **A**: `5.0` is a `double` literal by default. Cannot assign to `float` without an explicit cast.
- **B**: The `f` suffix makes `5.0f` a `float` literal. Valid.
- **C**: An `int` can be implicitly widened to `double`. Valid.
- **D**: Both B and C are correct.

**Exam Tip**:

- `5.0` → `double` (default)
- `5.0f` → `float` (requires `f` suffix)
- Integer literals can be assigned to `double` (widening conversion)

---

### Question 15: Increment/Decrement Operators

**Question**: What is the value of result after executing the following code?

```java
int a = 7, b = 3;
int result = a++ + --b;
```

A) 8  
B) 9  
C) 10  
D) 11

**Answer**: B

**Explanation**:

- `a++`: **Post-increment** → uses the current value (7) first, then increments `a` to 8
- `--b`: **Pre-decrement** → decrements `b` from 3 to 2 first, then uses the new value (2)
- Result: `7 + 2 = 9`

**Exam Tip**:

- **Postfix** (`a++`): "Use first, then change"
- **Prefix** (`++a`): "Change first, then use"

---

### Question 16: Nested If Statements

**Question**: What is printed?

```java
int x = 0;
if (x == 0)
    if (x > 0)
        System.out.println("A");
    else
        System.out.println("B");
System.out.println("C");
```

A) B C  
B) A C  
C) B  
D) C

**Answer**: A

**Explanation**:

- `x == 0` is true → enter inner `if`
- `x > 0` is false (x=0) → execute `else` → print "B"
- After the nested if completes, execute `System.out.println("C")`

**Exam Tip**: Java uses the **dangling else** rule: the `else` belongs to the **closest** `if` statement. Use braces `{}` to avoid confusion.

---

### Question 17: For Loop Execution

**Question**: How many times does the loop body execute?

```java
for (int i = 0; i < 10; i += 3) {
    System.out.println(i);
}
```

A) 3  
B) 4  
C) 5  
D) 10

**Answer**: B

**Explanation**:

- `i = 0` → `0 < 10` → execute (1st) → `i = 3`
- `i = 3` → `3 < 10` → execute (2nd) → `i = 6`
- `i = 6` → `6 < 10` → execute (3rd) → `i = 9`
- `i = 9` → `9 < 10` → execute (4th) → `i = 12`
- `i = 12` → `12 < 10` → false, loop ends

Total: 4 executions.

**Exam Tip**: Count iterations by tracking the start value, condition check, and increment pattern.

---

### Question 18: Array Indexing

**Question**: What is printed?

```java
int[] arr = {1, 2, 3, 4, 5};
arr[2] = arr[4] - arr[1];
System.out.println(arr[2]);
```

A) 2  
B) 3  
C) 4  
D) 5

**Answer**: B

**Explanation**:

- Array indexes start at **0**: `arr[0]=1, arr[1]=2, arr[2]=3, arr[3]=4, arr[4]=5`
- `arr[4] - arr[1]` = `5 - 2 = 3`
- `arr[2]` is assigned `3`

**Exam Tip**: Arrays are **0-indexed**. Remember: the first element is at index 0.

---

### Question 19: Switch Statement

**Question**: What is the output?

```java
int day = 2;
switch(day) {
    case 1:
        System.out.print("Mon ");
    case 2:
        System.out.print("Tue ");
    case 3:
        System.out.print("Wed ");
        break;
    default:
        System.out.print("Other");
}
```

A) Tue Wed  
B) Tue  
C) Mon Tue Wed  
D) Tue Wed Other

**Answer**: A

**Explanation**:

- `day = 2` → matches `case 2` → print "Tue "
- **No break after case 2!** → falls through to `case 3` → print "Wed "
- `case 3` has `break` → exit switch

**Exam Tip**: **Break statements are mandatory** in switch cases to prevent fall-through behavior!

---

### Question 20: While Loop with Continue

**Question**: What is the final value of sum?

```java
int sum = 0, i = 1;
while (i < 5) {
    sum += i;
    i++;
    if (i == 3) continue;
    sum += i;
    i++;
}
System.out.println(sum);
```

A) 6  
B) 8  
C) 10  
D) 12

**Answer**: C

**Explanation**:
Let's trace step by step:

| Iteration | sum | i   | sum += i | i++ | i==3?   | sum += i | i++ |
| --------- | --- | --- | -------- | --- | ------- | -------- | --- |
| 1         | 0   | 1   | sum=1    | i=2 | No      | sum=3    | i=3 |
| 2         | 3   | 3   | sum=6    | i=4 | No      | sum=10   | i=5 |
| 3         | 10  | 5   | -        | -   | 5<5? No | -        | -   |

Final sum = 10.

**Exam Tip**: `continue` skips the rest of the current iteration. Trace carefully!

---

### Question 21: String Concatenation

**Question**: What is printed?

```java
int a = 2, b = 3;
System.out.println("Result = " + a + b);
```

A) Result = 5  
B) Result = 23  
C) Result = 5 (with spaces)  
D) Result = 2 + 3

**Answer**: B

**Explanation**:

- String concatenation is **left-to-right**
- `"Result = " + a` → `"Result = 2"` (int converted to string)
- `"Result = 2" + b` → `"Result = 23"`

**Exam Tip**: Use parentheses for arithmetic: `"Result = " + (a + b)` → `"Result = 5"`

---

### Question 22: Method Overloading Ambiguity

**Question**: Which method is called?

```java
public class Main {
    static void test(int x, double y) {
        System.out.println("int, double");
    }
    static void test(double x, int y) {
        System.out.println("double, int");
    }
    public static void main(String[] args) {
        test(5, 5);
    }
}
```

A) int, double  
B) double, int  
C) Compilation error – ambiguous  
D) None, runtime error

**Answer**: C

**Explanation**:

- Both arguments are `int` literals
- Java could:
  - Widen first `int` to `double` → `test(double, int)`
  - Widen second `int` to `double` → `test(int, double)`
- **Ambiguous!** Java cannot decide which method to call.

**Exam Tip**: Method overloading requires **unambiguous resolution**. If multiple methods could match through different implicit conversions, it's a compile error.

---

## 二、填空题 (Fill-in-the-Blank Questions)

### 1. Declare double variable

```java
public class Main {
    public static void main(String[] args) {
        ________ price = 19.99;
        System.out.println(price);
    }
}
```

**Answer**: `double`

**Explanation**: The variable `price` stores a decimal value (19.99), so we need to use the `double` data type.

---

### 2. While loop condition

```java
public class Main {
    public static void main(String[] args) {
        int x = 1;
        ________ (x <= 5) {
            System.out.println(x);
            x++;
        }
    }
}
```

**Answer**: `while`

**Explanation**: This is a while loop structure. The `while` keyword precedes the condition in parentheses.

---

### 3. Method return

```java
public static int getLength(String s) {
    ________ s.length();
}
```

**Answer**: `return`

**Explanation**: The method declares a return type of `int`. We need the `return` keyword to send the value back to the caller.

---

### 4. Create array

```java
public static void main(String[] args) {
    int[] arr = ________ int[5];
    System.out.println(arr.length);
}
```

**Answer**: `new`

**Explanation**: To create an array dynamically, use the `new` keyword followed by the type and size.

---

### 5. If even/odd

```java
public class Main {
    public static void main(String[] args) {
        int num = 7;
        if (num % 2 ________ 0)
            System.out.println("Even");
        else
            System.out.println("Odd");
    }
}
```

**Answer**: `==`

**Explanation**: We check if `num` modulo 2 equals 0. The `==` operator is used for comparison (not `=` which is assignment).

---

### 6. Conditional operator

```java
public class Main {
    public static void main(String[] args) {
        int score = 85;
        String grade = (score >= 60) ________ "Pass" : "Fail";
        System.out.println(grade);
    }
}
```

**Answer**: `?`

**Explanation**: This is the ternary conditional operator: `condition ? trueValue : falseValue`. The `?` separates the condition from the true value.

---

### 7. For-each loop

```java
public class Main {
    public static void main(String[] args) {
        int[] numbers = {2, 4, 6, 8};
        int sum = 0;
        for (int num : ________)
            sum += num;
        System.out.println("Sum: " + sum);
    }
}
```

**Answer**: `numbers`

**Explanation**: In Java, the for-each loop (enhanced for loop) iterates over elements of an array or collection. The syntax is `for (dataType variable : arrayName)`. Here, we need to provide the array name `numbers` after the colon to iterate through its elements.

**Output**: `Sum: 20` (2 + 4 + 6 + 8 = 20)

**Exam Tip**: For-each loops are used when you don't need the index, just the element values. Always use the array/collection name after the colon `:`.

### Additional Fill-in-the-Blank Questions

#### 1. Declare integer variable

```java
__________ score = 100;
```

**Answer**: `int`

**Explanation**: `score` is an integer value, so we use the `int` data type.

---

#### 2. Complete if-else structure

```java
int number = -10;
if (number > 0) {
    System.out.println("Positive");
} __________ (number < 0) {
    System.out.println("Negative");
} else {
    System.out.println("Zero");
}
```

**Answer**: `else if`

**Explanation**: This is a multi-way conditional. After the first `if`, we use `else if` to check another condition before the final `else`.

---

#### 3. Complete for loop

```java
int sum = 0;
for (int i = 1; i <= 5; __________) {
    sum += i;
}
```

**Answer**: `i++` or `i += 1`

**Explanation**: The for loop needs an increment statement. `i++` increments `i` by 1 each iteration.

---

#### 4. Complete cube method

```java
public static int cube(int num) {
    __________ num * num * num;
}
```

**Answer**: `return`

**Explanation**: The method needs to return the computed cube value to the caller.

---

#### 5. Random uppercase letter

```java
public static char randomUpper() {
    return (char)('A' + (char)(Math.random() * (__________)));
}
```

**Answer**: `26`

**Explanation**: There are 26 letters in the English alphabet. `Math.random()` returns [0,1), so multiplying by 26 gives [0,26), which covers all uppercase letters from 'A' (65) to 'Z' (90).

---

#### 6. Compute average

```java
public static double getAverage(double[] arr) {
    double sum = 0;
    for (int i = 0; i < arr.length; i++) {
        sum += __________;
    }
    return __________;
}
```

**Answer**: `arr[i]` (first blank), `sum / arr.length` (second blank)

**Explanation**: First, accumulate the sum by adding each element `arr[i]`. Then return the sum divided by the number of elements to get the average.

---

### 7. Find maximum number in array

```java
public class Main {
    public static void main(String[] args) {
        int[] values = {5, 12, 8, 3, 9};
        int max = values[0];
        for (int i = 1; i < values.length; i++) {
            if (________) {
                max = values[i];
            }
        }
        System.out.println("Maximum: " + max);
    }
}
```

**Answer**: `values[i] > max`

**Explanation**: The algorithm starts by assuming the first element is the maximum. Then it compares each subsequent element with the current maximum. If the current element is larger, update the maximum.

---

## 三、程序阅读题 (Program Reading Questions)

### 1. Nested For Loops

**Code**:

```java
for (int i = 1; i <= 2; i++) {
    for (int j = 1; j <= 2; j++) {
        System.out.print("# ");
    }
    System.out.println();
}
```

**Output**:

```
# #
# #
```

**Explanation**:

- Outer loop runs 2 times (`i = 1`, `i = 2`)
- Inner loop runs 2 times for each outer iteration (`j = 1`, `j = 2`)
- `System.out.print("# ")` prints "# " without newline
- `System.out.println()` after inner loop creates a new line
- Result: 2 rows, each with 2 "# " characters

**Exam Tip**: For nested loops, trace the outer loop first, then the inner loop for each outer iteration.

---

### 2. Switch Statement with Fall-Through

**Code**:

```java
char grade = 'B';
switch (grade) {
    case 'A':
        System.out.print("Great ");
    case 'B':
        System.out.print("Good ");
    case 'C':
        System.out.print("Pass ");
        break;
    default:
        System.out.print("Fail");
}
```

**Output**:

```
Good Pass
```

**Explanation**:

- `grade = 'B'` → matches `case 'B'` → print "Good "
- **No break after case 'B'!** → falls through to `case 'C'` → print "Pass "
- `case 'C'` has `break` → exit switch

**Exam Tip**: Always remember to add `break` statements in switch cases unless you intentionally want fall-through behavior.

---

## 四、问答题 (Short Answer Questions)

### 1. What is the purpose of the break and continue keywords?

**Answer**:

**break**:

- Used in loops (`for`, `while`, `do-while`) and `switch` statements
- Immediately **exits** the loop or switch entirely
- Execution continues with the statement after the loop/switch

**continue**:

- Used only in loops
- **Skips** the remaining statements in the current iteration
- Immediately jumps to the next iteration of the loop
- The loop itself continues running

**Example**:

```java
for (int i = 0; i < 5; i++) {
    if (i == 2) continue;  // Skip iteration when i=2
    if (i == 4) break;     // Exit loop when i=4
    System.out.println(i);
}
// Output: 0, 1, 3
```

---

### 2. What is method overloading?

**Answer**:

Method overloading is a feature in Java that allows a class to have **multiple methods with the same name** but **different parameter lists**.

**Key Rules**:

1. **Same method name**
2. **Different parameter list** (different number of parameters, different types, or different order of types)
3. Return type **does not** affect overloading (two methods with same name and parameters but different return types cause a compile error)

**Example**:

```java
public class Calculator {
    int add(int a, int b) {          // Method 1: two ints
        return a + b;
    }
    double add(double a, double b) { // Method 2: two doubles
        return a + b;
    }
    int add(int a, int b, int c) {   // Method 3: three ints
        return a + b + c;
    }
}
```

**Benefits**:

- Improves code readability
- Allows using the same method name for similar operations
- Java automatically selects the correct method based on the arguments passed

---

## 五、编程题 (Programming Questions)

### 1. Recursive Method sum(n)

**Requirements**: Write a recursive method `sum(n)` to compute `1 + 2 + ... + n` (e.g., `sum(5) = 15`).

**Solution**:

```java
public class RecursiveSum {
    public static int sum(int n) {
        if (n == 1) {
            return 1;
        }
        return n + sum(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(sum(5));  // Output: 15
        System.out.println(sum(10)); // Output: 55
    }
}
```

**Explanation**:

- **Base Case**: When `n == 1`, return 1 directly (the sum of 1 is 1)
- **Recursive Case**: `sum(n) = n + sum(n - 1)` - the sum of 1 to n is n plus the sum of 1 to n-1

**Execution Trace for sum(5)**:

```
sum(5) = 5 + sum(4)
sum(4) = 4 + sum(3)
sum(3) = 3 + sum(2)
sum(2) = 2 + sum(1)
sum(1) = 1
       = 2 + 1 = 3
       = 3 + 3 = 6
       = 4 + 6 = 10
       = 5 + 10 = 15
```

**Exam Tip**: Always identify the base case first in recursion, then the recursive step that reduces the problem size.

---

### 2. Array Statistics

**Requirements**: Create array `{12, 45, 7, 23, 56, 9, 34}`, find the minimum value and count even numbers using methods.

**Solution**:

```java
public class ArrayStatistics {
    public static int findMin(int[] arr) {
        int min = arr[0];
        for (int i = 1; i < arr.length; i++) {
            if (arr[i] < min) {
                min = arr[i];
            }
        }
        return min;
    }

    public static int countEven(int[] arr) {
        int count = 0;
        for (int num : arr) {
            if (num % 2 == 0) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        int[] numbers = {12, 45, 7, 23, 56, 9, 34};
        int minValue = findMin(numbers);
        int evenCount = countEven(numbers);

        System.out.println("Array: " + java.util.Arrays.toString(numbers));
        System.out.println("Minimum value: " + minValue);
        System.out.println("Number of even numbers: " + evenCount);
    }
}
```

**Output**:

```
Array: [12, 45, 7, 23, 56, 9, 34]
Minimum value: 7
Number of even numbers: 3
```

**Explanation**:

**findMin() method**:

1. Initialize `min` with the first element `arr[0]`
2. Loop through the array from index 1 to end
3. If current element is smaller than `min`, update `min`
4. Return the final `min`

**countEven() method**:

1. Initialize `count` to 0
2. Use a for-each loop to iterate through each element
3. Check if element is even (`num % 2 == 0`)
4. Increment `count` for each even number
5. Return the final `count`

**Exam Tip**: Break down problems into smaller methods. Each method should have a single responsibility. Use for-each loops when you don't need the index.

---

## Exam Preparation Summary

| Topic     | Key Concepts                       | Common Traps                          |
| --------- | ---------------------------------- | ------------------------------------- |
| Arrays    | 0-indexing, length property        | Off-by-one errors                     |
| Loops     | for/while/do-while, continue/break | Forgetting increment, infinite loops  |
| Switch    | Case matching, break statements    | Fall-through behavior                 |
| Operators | `=` vs `==`, prefix vs postfix     | Confusing assignment with comparison  |
| String    | Concatenation is left-to-right     | Forgetting parentheses for math       |
| Methods   | Overloading rules, return types    | Ambiguous method calls                |
| Recursion | Base case + recursive step         | Stack overflow from missing base case |

**Good luck with your exam!** 🎯
