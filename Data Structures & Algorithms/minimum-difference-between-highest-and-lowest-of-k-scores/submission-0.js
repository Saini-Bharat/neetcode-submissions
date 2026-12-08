class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    minimumDifference(nums, k) {
        nums.sort((a,b) => a-b)
        let l = 0 ;
        let diff = 100000
        for(let i = k - 1 ; i < nums.length ; ++i){
            
                diff = Math.min(diff , nums[i] - nums[l])
                l++
        }
        return diff
    }
}
