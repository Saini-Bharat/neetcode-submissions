class Solution {
    /**
     * @param {number[]} arr
     * @return {number[][]}
     */
    minimumAbsDifference(arr) {
        let diff = Infinity
        let res = []
        arr.sort((a,b) => a-b)
        for(let i  = 0 ; i < arr.length - 1 ; ++i){
            diff = Math.min(diff, (arr[i+1] - arr[i]))
        }

        for(let i = 0 ; i < arr.length - 1 ; ++i){
            if((arr[i + 1] - arr[i]) == diff){
                res.push([arr[i], arr[i+1]])
            }
        }
        return res
    }
}
