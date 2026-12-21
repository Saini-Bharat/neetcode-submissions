class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    countBinarySubstrings(s) {
        let res = 0
        let prev = 0
        let curr = 1
        for(let i = 1 ; i < s.length ; ++i){
            if(s[i] == s[i -1]){
                curr++
            }else{
                res = res + Math.min(curr, prev)
                prev = curr
                curr = 1
            }
        }
        return res + Math.min(curr, prev)
    }
}
