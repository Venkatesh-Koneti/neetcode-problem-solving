class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const deDuplicateArray = new Set(nums);

        if(Array.from(deDuplicateArray)?.length === nums.length){
            return false
        }
        return true
    }
}
