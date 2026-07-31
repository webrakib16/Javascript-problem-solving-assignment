function calculateAiCost(tokensUsed){
    let extraToken ;
    let totalToken ;
    let cost ;

    // Invalid Check
    if(typeof tokensUsed !== "number" || tokensUsed < 0){
        return "Invalid";
    }

    if(tokensUsed <= 500){
        return 0;
    }
    extraToken = tokensUsed - 500;
    totalToken = Math.floor(extraToken/100);
    cost = totalToken * 5;
    return cost;

}

let result = calculateAiCost(-10);
console.log(result);