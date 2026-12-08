class Solution {
    /**
     * @param {string} blocks
     * @param {number} k
     * @return {number}
     */
    minimumRecolors(blocks, k) {
        let res = k;
        let l = 0
        let count = 0
        for(let r = 0 ; r < blocks.length ; ++r){
            if(blocks[r] == 'W'){
                count++
            }
            if(r-l + 1 == k){
                res = Math.min(res, count)
                if(blocks[l] == 'W'){
                    count--
                }
                l++
            }
        }
        return res
    }
}
