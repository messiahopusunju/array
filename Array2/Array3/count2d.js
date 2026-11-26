// ****** 2dArray -- count2d ******
// Given a 2D array (might not be rectangular), count how many numbers are in the 2D array. Return the result as a number.

// Examples

// count2d([[1],[2,3],[4,5,6]]) → 6
// count2d([[1,5,6],[5,5,9],[5,5,7]]) → 9
// count2d([[1],[2],[3],[4]]) → 4

function count2d(nums) {

    const nums = [[3, 4], [5, 6]];
console.log(count5in2x2(nums));
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    for (let j = 0; j < nums[i].length; j++) {
      count++;
    }
  }
  return count;
}