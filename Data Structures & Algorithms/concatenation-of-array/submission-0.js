class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        // for (let i in nums){
        //     // console.log(i)
        // }
        return [...nums, ...nums]
    }
}
