class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    arrangeCoins(n) {
        let l = 1
        let r = n 
        let res = 0
        while(l <= r){
            let m = Math.floor((l + r) / 2)
            let req = (m / 2)* (m + 1)
            if(req > n){
                r = m - 1
            }else{
                l = m + 1
                res = Math.max(m , res)
            }
        }
        return res
    }
}
