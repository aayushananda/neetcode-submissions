class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        let n = nums.length
        let arr = Array.from({length:2*n}, ()=>{})
        for(let i=0;i<nums.length;i++){
            arr[i] = nums[i]
            arr[i+n] = nums[i]
        }
        return arr
    }
}
