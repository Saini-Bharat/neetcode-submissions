class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maximumProduct(nums) {
        let first = -Infinity
        let second = -Infinity
        let third =  -Infinity
        let min1 = Infinity
        let min2 = Infinity
        for(let i = 0 ; i < nums.length ; ++i){
            let x = nums[i]
           
                if(x >first){
                    third = second
                    second = first
                    first = x
                }else if (x > second){
                    third = second
                    second = x
                }else if(x > third){
                    third =x 
                }
                if(x < min1 ){
                    min2 = min1
                    min1 = x
                }else if(x < min2){
                    min2 = x
                }
        }

        return Math.max(first*second*third , first*min1*min2)
    }
}
