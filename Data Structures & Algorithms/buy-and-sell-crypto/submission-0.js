class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let minVal=prices[0]
        let profit=0

        for(let i=1;i<=prices.length;i++){
            if((prices[i]-minVal)>profit){
                profit=prices[i]-minVal
            }else{
                minVal=Math.min(minVal,prices[i])
            }
           
        }
        return profit>0?profit:0
    }
}
