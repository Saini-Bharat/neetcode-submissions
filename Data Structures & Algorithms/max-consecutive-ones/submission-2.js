class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let max = 0
        let curr = 0  
        for(let i  = 0 ; i < nums.length ; ++i){
            if(nums[i] == 0){
                curr = 0
            }else{
                curr++
            }
            max = max > curr ? max : curr
        }
        return max
    }
}
