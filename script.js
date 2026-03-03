var removeDuplicates = function (nums) {
  let unique_numbers = 1;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] !== nums[i - 1]) {
      nums[unique_numbers] = nums[i];
      unique_numbers++;
    }
  }
  return unique_numbers;
};
