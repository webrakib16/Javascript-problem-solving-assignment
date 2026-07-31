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

let result = topRatedRestaurant ([{name:"Chillox",rating:4.5},{name:"Sultan's Dine",rating:4.8}]);
console.log(result)

