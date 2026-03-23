// 二分查找，针对有序，无重复的数组，快速查找值的下表
// 定义 target 在一个左闭右开的区间里，[left, right)

function search(nums, target) {
  let left = 0;
  let right = nums.length; // 右开区间，初始为数组长度而非 length - 1

  while (left < right) { // left === right 时区间为空，退出循环
    const mid = left + ((right - left) >> 1);
    if (nums[mid] === target) {
      return mid;
    } else if (nums[mid] < target) {
      left = mid + 1;  // target 在右半段，左边界移到 mid 右侧
    } else {
      right = mid;     // target 在左半段，右边界收缩到 mid（不含）
    }
  }

  return -1; // 未找到
}

console.log(search([1, 2, 3, 4, 7, 9, 10], 2));
