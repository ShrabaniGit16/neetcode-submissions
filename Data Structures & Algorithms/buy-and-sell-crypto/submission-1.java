class Solution {
    public int maxProfit(int[] prices) {
       int minVal=prices[0];
        int prof=0;

        for(int i=1;i<prices.length;i++){
            int diff=prices[i]-minVal;

            if(diff>prof){
                prof=diff;
            }else if(prices[i]<minVal){
                minVal=prices[i];
            }
        }

        return prof; 
    }
}
