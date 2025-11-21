async function orderFood() {
    console.log("Placing order for food...");
    //STATUS
    let status = await getStatus();
    console.log("Restaurant status:", status);
    function getStatus() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve("Order is being prepared");
            }, 2000);
        });
    }
   

}
orderFood();