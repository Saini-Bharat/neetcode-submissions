class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    mySqrt(x) {
        let l = 0 
        let r = x
        let res = 0 
        while (l <= r){
            let m = Math.floor((l+r)/2)
            let sqr = m * m
            if(sqr > x){
                r = m - 1
            }else if (sqr < x){
                res = Math.max(res , m)
                l = m + 1
            }else{
                return m
            }
        }
        return res
    }
}
