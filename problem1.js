function matchWinner(teamAGoals, teamBGoals) {
//  Invalid Check
  if (typeof teamAGoals !== "number" || typeof teamBGoals !== "number"){
    return "Invalid"
  }
/* Condition is starting here */ 
  else if (teamAGoals > teamBGoals ){
    return "Team A Won";
  }

  else if ( teamBGoals > teamAGoals ){
    return "Team B Won";
  }

  else if (teamAGoals === teamBGoals){
    return "Draw";
  }
  
  else {
    return "Invalid"
  }
  
}

let result = matchWinner(2,2)
console.log(result)
