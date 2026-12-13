class Solution {
    /**
     * @param {number[]} code
     * @param {number} k
     * @return {number[]}
     */
    decrypt(code, k) {
        let size = code.length
        let res = new Array(size).fill(0)
        for(let i = 0 ; i < code.length ; ++i){
            if(k > 0){
                for(let j = i+1 ; j < i + 1 + k ; ++j){
                    res[i] = res[i] + code[j % size]
                }
            }else if(k < 0){
                for(let j = i - 1 ; j > (i - 1 - Math.abs(k)) ; --j){
                console.log("inside", j )
                    res[i] = res[i] + code[((j % size) + size) % size]
                }
            }
        }
        return res
    }
}
