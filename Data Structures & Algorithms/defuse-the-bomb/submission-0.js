class Solution {
    /**
     * @param {number[]} code
     * @param {number} k
     * @return {number[]}
     */
    decrypt(code, k) {
        let res = []
        for(let i = 0 ; i < code.length ; ++i){
            if(k > 0){
                let sum = 0 
                let start = i + 1
                for(let j = 0 ; j < k ; ++j){
                    if(start > code.length -1){
                        start = 0 
                    }
                    sum = sum + code[start]
                    start++
                }
                res[i] = sum
            }else if(k < 0){
                console.log("inside negative")
                let sum = 0 
                let start = i - 1
                for(let j = 0 ; j < Math.abs(k) ; ++j){
                    console.log("inside j loop", start , sum) 
                    if(start < 0){
                        start = code.length - 1
                    }
                    sum = sum + code[start]
                    start--
                }
                res[i] = sum
            }else{
                res[i] = 0
            }
        }
        return res
    }
}
