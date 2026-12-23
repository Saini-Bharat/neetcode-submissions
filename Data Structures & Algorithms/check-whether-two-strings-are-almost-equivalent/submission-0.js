class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {boolean}
     */
    checkAlmostEquivalent(word1, word2) {
        let map1 = {}
        let map2 = {}
        for(let i = 0 ; i < word1.length ; ++i){
            map1[word1[i]] = (map1[word1[i]] | 0) + 1
            map2[word2[i]] = (map2[word2[i]] | 0) + 1
        }
        let key1 = Object.keys(map1)
        let key2 = Object.keys(map2)

        for(let i = 0 ; i < key1.length; ++i){
            if(Object.hasOwn(map2, key1[i])){
                if(!(map2[key1[i]] - map1[key1[i]] < 4)){
                    return false
                }
            }else if(map1[key1[i]] > 3){
                return false
            }
            if(Object.hasOwn(map1, key2[i])){
                if(!(map1[key2[i]] - map2[key2[i]] < 4)){
                    return false
                }
            }else if(map2[key2[i]] > 3){
                return false
            }
        }
        return true
    }
}
