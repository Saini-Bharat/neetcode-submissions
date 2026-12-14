class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    searchInsert(nums, target) {
        // let l = 0
        // let r = nums.length - 1
        // let last = 0
        // while (l <= r){
        //     let m = Math.floor((l+r +1)/2)
        //     if(target > m){
        //         l = m + 1
        //     }else if(target < m ){
        //         r = m -1
        //     }else{
        //         return m
        //     }
        //     last = m
        // }
        // return last
        for(let i = 0 ; i < nums.length ; ++i){
            if(target <= nums[i]){
                return i
            }
        }
        return nums.length
    }
}
