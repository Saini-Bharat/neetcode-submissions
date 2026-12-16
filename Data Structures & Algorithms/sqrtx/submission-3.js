class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    mySqrt(x) {
        for(let i  = 0 ; i <= x ; ++i){
            let sqr = i * i 
            if(sqr == x){
                return i 
            }else if( sqr > x){
                return i -1
            }
        }
    }
}
