class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    arrangeCoins(n) {
        let row = 0
        while(n - row > 0){
            row++
            n = n - row
        }
        return row
    }
}
