class Solution {
    /**
     * @param {number} num
     * @return {boolean}
     */
    isPerfectSquare(num) {
        if(Math.sqrt(num) == Math.floor(Math.sqrt(num))){
            return true
        }else{
            return false
        }
    }
}
