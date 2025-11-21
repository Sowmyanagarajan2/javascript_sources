//object -> container that information can be stored in
//key-value pairs -> properties example name : 'sowmya, age:25'
//object -> stores information in key-value pairs 
//key -> name of the data
//value -> actual data
//dot notation and bracket notation to access object properties

//ecommerce product object
let product = {
    title:"laptop",
    price:75000,
    brand:"Dell",
    rating:4.5,
    inStock:true
};

console.log(product); //entire object
console.log("product name  : "+product.title); //dot notation
console.log(product['price']); //bracket notation

//person object 
let person = {
    name:"Sowmya",
    age:25,
    city:"Coimbatore",
    isEmployed:true
};

//modify object properties
person.age = 26; //dot notation
person['city'] = "Chennai"; //bracket notation
console.log(person);

//variable vs object 
let phoneBrand = "Apple"; //variable


