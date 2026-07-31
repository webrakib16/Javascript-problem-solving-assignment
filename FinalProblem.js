/* **************** PROBLEM - 01 ********************** */

function matchWinner(teamAGoals, teamBGoals) {
//  Invalid Check
  if(typeof teamAGoals !== "number" || typeof teamBGoals !== "number"){
    return "Invalid"
  }
/* Condition is starting here */ 
  else if(teamAGoals > teamBGoals ){
    return "Team A Won";
  }

  else if ( teamBGoals > teamAGoals ){
    return "Team B Won";
  }

  else if (teamAGoals === teamBGoals){
    return "Draw";
  }
  
  else{
    return "Invalid"
  }
  
}


/* ****************** PROBLEM - 02 ************************ */

function isElevatorSafe(weights) {

  let total = 0;

  for(let i = 0;i < weights.length; i++){
    total += weights[i]
  }
  
  // Invalid Check
  if(!Array.isArray(weights)){
    return "Invalid";
  }

  else if(total <= 400){
    return true
  }
  
  else {
    return false
  }
}


/* ****************** PROBLEM - 03 ************************ */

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


/* ****************** PROBLEM - 04 ************************ */

function topRatedRestaurant(restaurants) {

    // Invalid Check
     if(!Array.isArray(restaurants) || restaurants.length === 0){
        return "Invalid";
     }

     let bestRestaurant = restaurants[0];

     for(let i = 1; i < restaurants.length; i++){
        if(restaurants[i].rating > bestRestaurant.rating){
            bestRestaurant = restaurants[i]
        }

     }
     return bestRestaurant.name.toUpperCase()
}



/* ****************** PROBLEM - 05 ************************ */

function averageResponseTime(times) {
    let total = 0;

    // Invalid check
  if (!Array.isArray(times) || times.length === 0 ){
        return "Invalid";
   }
   
    for (let i = 0; i < times.length; i++) {
      if(typeof times[i] !== "number"){
        return "Invalid";
      }
      total += times[i];
    }
   
  return total / times.length;
}