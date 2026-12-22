class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    arrayRankTransform(arr) {
        let map = {}
        let narr = [...arr]
        narr.sort((a,b) => a-b)
        let count = 1
        for(let i = 0 ; i <= narr.length ; ++i){
            if(!Object.hasOwn(map, narr[i])){
                map[narr[i]] = count
                count++
            }
        }
        for(let i = 0 ; i < arr.length ; ++i){
            arr[i] = map[arr[i]]
        }
        return arr
    }
}
