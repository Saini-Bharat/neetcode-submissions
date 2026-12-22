class Solution {
    /**
     * @param {number[][]} logs
     * @return {number}
     */
    maximumPopulation(logs) {
        let arr = new Array(101).fill(0)
        for(let [birth , death] of logs){
            arr[birth - 1950]++
            arr[death - 1950]--
        }
        let alive = 0 
        let max = 0
        let first = 1950
        for(let i = 0 ; i < 101 ; ++i){
            alive = alive + arr[i]
            if(alive > max){
                max = alive
                first = 1950 + i
            }
        }
        return first
        
    }
}
