//A. part 1

// q1)
let str="123"
let num = Number(str)
console.log(num+7);

//==========

 //q2)
 function falsyValue(value){
 if(""){
    console.log("valid");
 }
 else
    console.log("invalid");
 }
 falsyValue(0)

 //===============

 //q3)
 for(var i =1 ; i<=10 ; i++ ){
     if(i%2==0)
        continue
    else
        console.log(i);
        
 }

//=================

//q4)
let arr =[1,2,3,4,5]
console.log(arr.filter(item=> item%2==0));

//=====================

//q5)
let arr1=[1,2,3]
let arr2=[4,5,6]
let merged =[...arr1 , ...arr2]
console.log(merged);

//=========================
// q6)
let value =2

switch (value){
    case 1:
        console.log("Sunday");
        break
    case 2:
        console.log("Monday");
        break
    case 3:
        console.log("Tuesday");
        break
    case 4:
        console.log("Wednesday");
        break
    case 5:
        console.log("Thursday");
        break
    case 6:
        console.log("Friday");
        break
    case 7:
        console.log("Saturday");
        break
    default:
        console.log("It's not a day");
        break
            
}

//===================

//q7)
let arr3 =["a", "ab", "abc"]
console.log(arr3.map(item=> item.length));

//======================

//q8)
function check(value){
    if(value%3==0 && value%5==0)
        console.log("Divisible by both");
    else 
        console.log("not Divisible by both");
}
check(15)

//====================

//q9)

const arrowSquare = (num)=> {
    return num**2
}
console.log(arrowSquare(5));

//===========================

//q10)

function destructuresObject(name , age){
    return `${name} is ${age} years old`
}
let person={name:"John" , age:25}
console.log(destructuresObject(person.name, person.age));

//======================

//q11)
function sum(...numbers){
    console.log(numbers.reduce((acc , curr) =>acc+curr ,0 ));   
}
sum(1,2,3,4,5)

//==============
//q12)

 function returnPromise(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
           resolve("Success")
        },3000
            
        )
    }   )
 }

 returnPromise().then(msg=>console.log(msg))

//==========

//q13)
function largestNum(arr){
    max =arr[0]
    for(var i=0 ; i<arr.length ; i++){
        if(arr[i]>max)
            max=arr[i]
    }
    return max
}
var arr4=[1,3,7,2,4]
var maxNum= largestNum(arr4)
console.log("Largest Number Is "+maxNum);

//=================

//q14)

function keys(person){
   return Object.keys(person);  
}

var person1={
    name:"John",
    age:30
}

console.log(keys(person1));

//==================

//q15)

function split(str){
    return str.split(" ")
}
var str1 = "The quick brown fox"
console.log( split(str1));

//=========================

/* B. Part 2 :
 
1)
  for each : method , execute function for each element in array , can't use break or continue
  for of : loop , It goes through all the elements , can use break or continue

2)
  Hoisting : moving declarations to the top of their scope before executing the code.
     console.log(a)==> undefined
     var a = 2

  Temporal Dead Zone:  TDZ is the time before a let or const variable is declared when  can't use it  
     console.log(a) ==> referenceError 
     const a=2

3)
 (loose equality ==) compare value only
 (strict equality ===) compare value and type

4)
 try-catch is used in JavaScript to handle errors without stopping the program*/
    // try{
    //   let obj;
    //   console.log(obj.name);
      
    // }catch(error){
    //     console.log("object is empty");
     
    // }

   // important in asynchronous operations ( fetch or await) because these operations may fail after some time, and try-catch prevents the program from crashing.

//5)
  //conversion : manually convert 
    // var x = "123"
    // var y= Number(x)
    // console.log(y+2);
  // coersion : automatically convert 
//   console.log("5"+ 2);  ==> convert 2 to string

//=============================

//C.Part 3 : Bonus

// /**
//  * @param {integer} init
//  * @return { increment: Function, decrement: Function, reset: Function }
//  */

// var createCounter = function(init) {
//     let count = init;
//     return{
//         increment :function(){
//             count++
//             return count ;
//         },
        
//         decrement: function(){
//             count--
//             return count ;
//         },
//         reset: function(){
//             count=init
//             return count;
//         }
//     }
    
// };


//   const counter = createCounter(5)

//   console.log(counter.increment()); ==>6
//   console.log(counter.reset()); ==>5
//   console.log(counter.decrement()); ==>4



  
 
  
    
       

    

 



 




    


