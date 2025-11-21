//array 
let weekdays = ['monday','tuesday','wednesday','thursday','friday'];
console.log(weekdays);
//numeric array
let age =[20,25,30,35,40];
console.log(age);
//mixed array
let mixedArray = ['hello', 42, true, null, 3.14];
console.log(mixedArray);
//accessing array elements
console.log(weekdays[0]); //monday
console.log(age[1]);
//empty array and adding elements later
let marks=[];
marks[0]=85;
marks[1]=90;
marks[2]=78;
console.log(marks);
//array length
console.log(weekdays.length); //5
console.log(age.length);
//first and last elements
console.log(weekdays[0]); //first element
console.log(weekdays[weekdays.length - 1]); //last element
//iterating through an array
for(let i =0;i<weekdays.length;i++){
    console.log(weekdays[i]);
}

//modify array elements
weekdays[4]="updated Friday";
console.log(weekdays);

//push and pop
//let weekdays = ['monday','tuesday','wednesday','thursday','friday'];

weekdays.push('Saturday');
console.log(weekdays); //added Saturday
weekdays.pop();
console.log(weekdays); //removed Saturday
//shift and unshift
weekdays.unshift('Sunday');
console.log(weekdays); //added Sunday at start
weekdays.shift();
console.log(weekdays); //removed Sunday from start