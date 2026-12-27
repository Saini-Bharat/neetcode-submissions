class Solution {
    /**
     * @param {string[]} words
     * @return {string[]}
     */
    stringMatching(words) {
        let res = new Set()

        for(let i = 0 ; i < words.length ; ++i){
            for(let j = 0 ; j < words.length ; ++j){
                if(words[j].includes(words[i]) && j != i){
                    res.add(words[i])
                    break
                }
            }
        }
        return [...res]
        
    }
}
