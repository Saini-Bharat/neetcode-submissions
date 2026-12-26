class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLastWord(s) {
        let word = 0
        let i = 0
        while( i < s.length){
            if(s[i] == " "){
                while( i < s.length && s[i] == " "){
                    i++
                }
                if(i == s.length){
                    return word
                }
                word = 0
            }else{
                word++
                i++
            }
        }
        return word
    }
}
