class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    scoreOfString(s) {
        let scr = 0
        for(let i = 0 ; i <s.length - 1 ; ++i){
            scr = scr + Math.abs(s[i+1].charCodeAt(0) - s[i].charCodeAt(0))
        }
        return scr
    }
}
