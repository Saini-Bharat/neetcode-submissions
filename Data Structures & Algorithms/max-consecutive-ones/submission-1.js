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
                max = max > curr ? max : curr
                curr = 0 
            }else{
                curr++
            }
        }
        return max > curr ? max : curr 
    }
}
