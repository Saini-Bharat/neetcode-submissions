class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {boolean}
     */
    checkAlmostEquivalent(word1, word2) {
        let arr = new Array(26).fill(0)
        for(let i = 0 ; i < word1.length ; ++i){
            arr[word1.charCodeAt(i) - 97]++
            arr[word2.charCodeAt(i) - 97]--
        }
        for(let i = 0 ; i < arr.length ; ++i){
            if(Math.abs(arr[i]) > 3){
                return false
            }
        }
        return true
    }
}
