//promise to wait and continue when the result is ready
//states -pending , resolved(success)/rejected(failed)

let foodOrder = new Promise((resolve) => 
    {
        setTimeout(()=>{
            resolve("Pizza is ready!");
        },3000); //3 seconds delay to simulate order preparation
    });
     foodOrder.then((message)=>
   console.log(message)); //Pizza is ready!));

     // using variable instead of state in promise 
        let drinkOrder = new Promise((resolve,reject)=>
        {
            let isAvailable = false; //change to true to test success case
            setTimeout(()=>{
                if(isAvailable){
                    resolve("Coke is served!");
                }   
            },2000); //2 seconds delay
            if(!isAvailable){
                reject("Sorry, Coke is out of stock.");
            }
        });

