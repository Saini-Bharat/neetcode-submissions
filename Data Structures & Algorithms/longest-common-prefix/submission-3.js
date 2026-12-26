class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        let pre = strs[0]
        for(let i = 0 ; i < strs.length ; ++i){
            if(strs[i].length == 0){
                return ""
            }
            let short = pre.length < strs[i].length ? strs[i].length : pre.length
            for(let j = 0 ; j < short ; ++j){
                if(pre[j] != strs[i][j]){
                    pre = pre.slice(0,j)
                    break
                }
            }
        }
        return pre    
    }
}
