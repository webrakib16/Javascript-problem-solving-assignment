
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

let result = isElevatorSafe(["60,75,50"]) 
console.log(result)


