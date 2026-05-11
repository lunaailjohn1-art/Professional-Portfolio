const assert = require('node:assert'); // Do not touch this

/* 
 * You'll earn points for each test your function passes. 
 * There are 15 tests total: 5 that you can see and work with, 
 * plus 10 hidden tests that I'll use to evaluate your final submission.
 */

function findTwoSum(nums, target) {
    // Create a map to store numbers and their indices
    const numMap = new Map();
    
    // Iterate through the array once
    for (let i = 0; i < nums.length; i++) {
        const currentNum = nums[i];
        const complement = target - currentNum;
        
        // Check if the complement exists in our map
        if (numMap.has(complement)) {
            // Return the indices of complement and current number
            return [numMap.get(complement), i];
        }
        
        // Store the current number with its index
        numMap.set(currentNum, i);
    }
    
    // Return empty array if no solution found (though problem guarantees one solution)
    return [];
}

// Additional test cases to demonstrate functionality
console.log("=== Additional Test Cases ===");
console.log(`findTwoSum([2, 7, 11, 15], 9): [${findTwoSum([2, 7, 11, 15], 9)}]`); // [0, 1]
console.log(`findTwoSum([3, 2, 4], 6): [${findTwoSum([3, 2, 4], 6)}]`); // [1, 2]
console.log(`findTwoSum([3, 3], 6): [${findTwoSum([3, 3], 6)}]`); // [0, 1]
console.log(`findTwoSum([1, 3, 5, 7, 9], 10): [${findTwoSum([1, 3, 5, 7, 9], 10)}]`); // [1, 3]
console.log(`findTwoSum([5, 5], 10): [${findTwoSum([5, 5], 10)}]`); // [0, 1]
console.log();

/* 
 * +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 * Ignore everything under this part as this is only to help you asses if what you built is accurate.
 * DO NOT MODIFY ANYTHING UNDER THIS COMMENT, ANY MODIFICATION COULD RESULT WITH THE INVALIDATION OF YOUR
 * SUBMISSION.
 * +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 */

function runTest(id, nums, target, expected) {
  try {
    const result = findTwoSum(nums, target);
    assert.deepStrictEqual(result, expected);
    console.log(`Test ${id} Passed: [${nums}], target ${target} => [${result}]`);
  } catch (err) {
    console.error(`Test ${id} Failed: [${nums}], target ${target} | Expected [${expected}] but got [${findTwoSum(nums, target)}]`);
  }
}

console.log("Starting Two Sum Validation Tests...\n");

runTest(1, [2, 7, 11, 15], 9, [0, 1]);
runTest(2, [3, 2, 4], 6, [1, 2]);
runTest(3, [3, 3], 6, [0, 1]);

runTest(4, [1, 5, 7, 11], 12, [0, 3]);
runTest(5, [10, 20, 30, 40, 50], 90, [3, 4]);

console.log("\nTests Completed.");