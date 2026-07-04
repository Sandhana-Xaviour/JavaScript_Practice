var bikes = [
    {name: "Honda", color: "Red", price: 1000},
    {name: "Yamaha", color: "Green", price: 1500},
    {name: "Suzuki", color: "Blue", price: 2000},
]

nameOnly = (bikesData) => bikesData.color;
var result = bikes.map(nameOnly);
console.log(result);