class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        if (s.trim() === "") return true;

        s = s.toLowerCase();
        let filterStr = "";
        for (let i = 0; i < s.length; i++) {
            if (s[i].match(/[a-z0-9]/i)) {
                filterStr = filterStr + s[i];
            }
        }

        let mid = Math.floor(filterStr.length / 2);

        for (let j = 0; j < mid; j++) {
            if (filterStr[j] !== filterStr[filterStr.length - 1 - j]) {
                return false;
            }
        }

        return true;
    }
}
