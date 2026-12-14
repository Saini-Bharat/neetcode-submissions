class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    sumCounts(nums) {
        let l = nums.length 
        let res = 0 
        for(let i = 0 ; i <l ; ++i){
            let map = new Set()
            for(let j = i ; j < l ; ++j){
                map.add(nums[j]);
                res = res + (map.size*map.size);
            }
        }
        return res
    }
}
