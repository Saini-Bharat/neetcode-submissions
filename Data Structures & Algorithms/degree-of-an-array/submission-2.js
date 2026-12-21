class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findShortestSubArray(nums) {
         let map = {};

        for (let i = 0; i < nums.length; i++) {
            if (!map[nums[i]]) {
                map[nums[i]] = {
                    count: 0,
                    first: i,
                    last: i
                };
            }

            map[nums[i]].count++;
            map[nums[i]].last = i;
        }

        let degree = 0;
        let res = nums.length;

        for (let key in map) {
            let item = map[key];

            if (item.count > degree) {
                degree = item.count;
                res = item.last - item.first + 1;
            } else if (item.count === degree) {
                res = Math.min(
                    res,
                    item.last - item.first + 1
                );
            }
        }

        return res;
    }
}
