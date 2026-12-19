class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    repeatedCharacter(s) {
        let set = new Set()
        for(let i = 0 ; s.length ; ++i){
            if(set.has(s[i])){
                return s[i]
            }
            set.add(s[i])
        }
    }
}
