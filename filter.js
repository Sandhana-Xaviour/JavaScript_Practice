var bikes = [
    {name: "Honda", color: "Red", price: 1000},
    {name: "Yamaha", color: "Green", price: 1500},
    {name: "Suzuki", color: "Blue", price: 2000},
]

onlyRed = (bikesData) => bikesData.color === "Red";
var bikeFilter = bikes.filter(onlyRed);

console.log(bikeFilter);