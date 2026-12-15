class Solution {
    /**
     * @param {number} num
     * @return {boolean}
     */
    isPerfectSquare(num) {
        let l = 1
        let r = num
        while (l <= r){
            let m = Math.floor((l+r)/2)
            let sqr = m*m
            if(sqr > num){
                r = m - 1
            }else if( sqr < num){
                l = m + 1
            }else{
                return true
            }
        }
        return false    
    }
}
