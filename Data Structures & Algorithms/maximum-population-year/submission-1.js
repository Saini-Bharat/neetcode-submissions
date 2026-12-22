class Solution {
    /**
     * @param {number[][]} logs
     * @return {number}
     */
    maximumPopulation(logs) {
        let map = {}
        for(let i = 0 ; i < logs.length ; ++i){
            for(let j = 0 ; j < (logs[i][1] - logs[i][0]) ; ++j){
                let key  = 
                map[logs[i][0] + j] = (map[logs[i][0] + j] | 0) + 1
            }
        }
        let key = Object.entries(map).reduce((max, curr) => max[1] >= curr[1] ? max : curr)[0]
        return Number(key)
        
    }
}
