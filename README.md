# Day 4 — JavaScript String Methods

## Overview

This project covers two categories of JavaScript string methods:
string character methods and string search and extraction methods.

Built during the freeCodeCamp JavaScript Algorithms and Data Structures
Certification, as part of my #100DaysOfCode challenge at CodeTrain Africa.

---

## Methods Covered

### 1. String Search — `includes()`

Determines whether a string contains a specified substring.
Returns a boolean (`true` or `false`). Case-sensitive.

**Syntax**
```js
string.includes(searchValue)
```

**Examples**
```js
const mySentence = "CodeTrain is a great place to learn web development.";

mySentence.includes("CodeTrain");   // true
mySentence.includes("JavaScript");  // false
mySentence.includes("codetrain");   // false — case-sensitive
```

---

### 2. String Extraction — `slice()`

Extracts a section of a string and returns it as a new string.
Does not modify the original string.

**Syntax**
```js
string.slice(startIndex, endIndex)
```

- `startIndex` — where extraction begins (inclusive)
- `endIndex` — where extraction ends (exclusive). Optional.
- Negative index — counts from the end of the string

**Examples**
```js
const message = "Welcome to CodeTrain!";

message.slice(11, 23);  // "CodeTrain!" — extracts by range
message.slice(0, 7);    // "Welcome"   — extracts from start
message.slice(-1);      // "!"         — last character
```


## Real-World Use Cases
- `includes()` — search bars, keyword filters, input validation
- `slice()` — trimming display text, parsing substrings, formatting output


---

## Author
**Bless Kojo Dandzo**
Software Engineering Student — CodeTrain Africa
