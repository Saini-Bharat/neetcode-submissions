class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    searchInsert(nums, target) {
        let l = 0
        let r = nums.length - 1
        let last = nums.length
        while (l <= r){
            let m = Math.floor((l+r)/2)
            if(target > nums[m]){
                l = m + 1
            }else if(target < nums[m] ){
                last = m
                r = m -1
            }else{
                return m 
            }
        }
        return last
    }
}
