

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

let result = averageResponseTime([120, "200", 150])
console.log(result)