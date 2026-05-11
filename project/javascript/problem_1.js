const assert = require('node:assert'); // Do not touch this

/* 
 * You'll earn points for each test your function passes. 
 * There are 15 tests total: 5 that you can see and work with, 
 * plus 10 hidden tests that I'll use to evaluate your final submission.
 */

/* 
 * To test your function just run this file using one of the following:
 * - the F5 (varies dependinng on your config)
 * - Run>Start Debugging
 * - running node problem_1.js on the terminal
 */
function isValidParentheses(str) {
    // Stack to keep track of opening brackets
    const stack = [];
    
    // Mapping of closing brackets to their corresponding opening brackets
    const bracketMap = {
        ')': '(',
        '}': '{',
        ']': '['
    };
    
    // Set of opening brackets for quick lookup
    const openingBrackets = new Set(['(', '{', '[']);
    
    // Iterate through each character in the string
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        
        // If it's an opening bracket, push to stack
        if (openingBrackets.has(char)) {
            stack.push(char);
        }
        // If it's a closing bracket
        else if (bracketMap[char]) {
            // If stack is empty or top doesn't match, return false
            if (stack.length === 0 || stack.pop() !== bracketMap[char]) {
                return false;
            }
        }
        // Ignore any other characters (though problem says string only contains brackets)
    }
    
    // Valid if stack is empty (all brackets closed)
    return stack.length === 0;
}

// Additional test cases to demonstrate functionality
console.log("=== Additional Test Cases ===");
console.log(`isValidParentheses("()"): ${isValidParentheses("()")}`); // true
console.log(`isValidParentheses("()[]{}"): ${isValidParentheses("()[]{}")}`); // true
console.log(`isValidParentheses("(]"): ${isValidParentheses("(]")}`); // false
console.log(`isValidParentheses("([)]"): ${isValidParentheses("([)]")}`); // false
console.log(`isValidParentheses("{[]}"): ${isValidParentheses("{[]}")}`); // true
console.log(`isValidParentheses(""): ${isValidParentheses("")}`); // true (empty string is considered valid)
console.log(`isValidParentheses("["): ${isValidParentheses("[")}`); // false
console.log(`isValidParentheses("]"): ${isValidParentheses("]")}`); // false
console.log();

/* 
 * +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 * Ignore everything under this part as this is only to help you asses if what you built is accurate.
 * DO NOT MODIFY ANYTHING UNDER THIS COMMENT, ANY MODIFICATION COULD RESULT WITH THE INVALIDATION OF YOUR
 * SUBMISSION.
 * +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 */

// Helper to run tests
function runTest(id, input, expected) {
  try {
    const result = isValidParentheses(input);
    assert.strictEqual(result, expected);
    console.log(`Test ${id} Passed: "${input}" => ${expected}`);
  } catch (err) {
    console.error(`Test ${id} Failed: "${input}" | Expected ${expected} but got ${!expected}`);
  }
}

console.log("Starting Parentheses Validation Tests...\n");
// --- 15 COMPREHENSIVE TEST CASES ---

// Basic Valid Cases
runTest(1, "()", true);
runTest(2, "[]", true);
runTest(3, "{}", true);

// Combined Valid Cases
runTest(4, "()[]{}", true);
runTest(5, "{[()]}", true);

console.log("\nTests Completed.");