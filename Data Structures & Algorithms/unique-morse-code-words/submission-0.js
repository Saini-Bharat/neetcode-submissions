class Solution {
    /**
     * @param {string[]} words
     * @return {number}
     */
    uniqueMorseRepresentations(words) {

        const morse = {
            'a':'.-',
            'b':'-...',
            'c':'-.-.',
            'd':'-..',
            'e':'.',
            'f':'..-.',
            'g':'--.',
            'h':'....',
            'i':'..',
            'j':'.---',
            'k':'-.-',
            'l':'.-..',
            'm':'--',
            'n':'-.',
            'o':'---',
            'p':'.--.',
            'q':'--.-',
            'r':'.-.',
            's':'...',
            't':'-',
            'u':'..-',
            'v':'...-',
            'w':'.--',
            'x':'-..-',
            'y':'-.--',
            'z':'--..',
        };
        const set = new Set()
        for(let i = 0 ; i < words.length ; ++i){
            let code = ''
            for(let j = 0 ; j < words[i].length ; ++j){
                code  = code + morse[words[i][j]]
            }
            set.add(code)
        }
        return set.size
    }
}
