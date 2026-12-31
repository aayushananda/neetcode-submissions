class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        let n = nums.length
        let ans = Array.from({length:2*n}, ()=>0) 
        for(let [i,v] of nums.entries()){
            ans[i] = nums[i]
            ans[i+n] = nums[i]
        }
        return ans
    }
}
