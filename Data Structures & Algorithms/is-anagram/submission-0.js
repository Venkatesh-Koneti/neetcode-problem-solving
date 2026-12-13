class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */

    isAnagram(s, t) {
        if(s.length !== t.length){
            return false
        }
        const sObj = {};
        const tObj = {};
        for(let i of s){
            if(sObj[i]){
                sObj[i]+=1
            }
            else{
                sObj[i] = 1
            }
        }

        for(let i of t){
            if(tObj[i]){
                tObj[i]+=1
            }
            else{
                tObj[i] = 1
            }
        }

        console.log(sObj, tObj)

        const unique = new Set(s.split(""));
        console.log(unique, Array.from(unique))
        for(let j of Array.from(unique)){
            if(!((t.split("")).includes(j))){
                console.log("dd")
                return false
            }
            if(sObj[j]!==tObj[j]){
                console.log("CC")
                return false
            }
        }
        return true
    }
}
