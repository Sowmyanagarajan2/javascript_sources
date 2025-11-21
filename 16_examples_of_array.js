//function - reusable block of code
//DRY - don't repeat yourself
//hoisting - we call the function before it's declared

welcome();
function welcome() 
{
    console.log("Welcome to Fruitshop!");
}

//array - key value format to store multiple values
let fruits = [
    {name:'Apple',color:'Red',price:100},
    {name:'Banana',color:'Yellow',price:50},
    {name:'Grapes',color:'Purple',price:200},
    {name:'Orange',color:'Orange',price:80},
    {name:'Mango',color:'Yellow',price:150},
];
console.log(fruits);
//accessing single value 
console.log(fruits[2].name); //Grapes
console.log(fruits[0].price); //100

//simulating data coming from a database
const fruitFromDB = () =>{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(fruits);
        },2000);
    });
};

