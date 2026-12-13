class Solution {
    /**
     * @param {number[]} code
     * @param {number} k
     * @return {number[]}
     */
    decrypt(code, k) {
        let size = code.length
        let res = new Array(size).fill(0)
        let l = 0 
        let sum = 0 
        for(let r = 0 ; r < size + Math.abs(k) ; ++r){
            sum = sum + code[((r + size) % size)]
            if(r  - l + 1 > Math.abs(k)){
                sum = sum - code[(l + size) % size]
                l = ((l + size) + 1) % size
            }
            if(r - l + 1 == Math.abs(k)){
                if(k > 0){
                    res[((l + size) - 1) % size] = sum
                }else if (k < 0){
                    res[((r + size) + 1) % size] = sum
                }
            }
        }
        return res
    }
}
