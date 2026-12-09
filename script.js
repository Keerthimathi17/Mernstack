// //  console.log("keerthi");
// //  var a = 10;
// // console.log(a);

// // let b;
// // b = 20;
// // console.log(b);

// // const c = 30;
// // console.log(c);

// // var a =10;
// // var b= "10";
// // console.log(a+b);
// // console.log(a-b);
// // console.log(a!=b);

// var mark=10;
// var name = "divi";
// var present = true;
// var bigInt = 12345678n;
// var sym = Symbol('h1');
// var a ;
// var b = null;

// console.log(typeof mark);
// console.log(typeof name);
// console.log(typeof present);
// console.log(typeof bigInt)
// console.log(typeof sym);
// console.log(typeof a);
// console.log(typeof b);

// var arr = [1,2,3,4];
// console.log(typeof arr);
// var obj = { 
//     name : "kiki",
//     dept : "eee"
// }
// console.log(obj);
// var flag = false;
// if (flag){
//     console.log("satisfied");
// }else{
//     console.log("un satisfied");
// }

// var num = 9;
// if(num%2==0)
// {
//     console.log(`${num} is a even number`);
// }
// else{
//     console.log("Odd number");
// }

// var m = 98;
// if(m >= 90)
// {
//     console.log("O grade");
// }else if(m>=70)
// {
//         console.log("A grade");
// }
// else if(m>=50)
// {
//         console.log("B grade");
// }
// else if(m>=35)
// {    console.log("C grade");
// }
// else{
//         console.log("Fail");
// }

// function add()
// {
//     console.log(10+20);
// }
// add();


// function add(a,b)
// {
//     console.log(a+b);
// }
// add(10,20);

// ArrowFunction
// var sub = ()=>{
//     console.log(10+30);
// }
// sub();

// var day = 2;
// switch(day){
//     case 1:{
//         console.log("Sunday")
//         break
//     }
//      case 2:{
//         console.log("Monday")
//         break
//     }
//      case 3:{
//         console.log("Tuesday")
//         break
//     }
//      case 4:{
//         console.log("Wednesday")
//         break
//     }
//      case 5:{
//         console.log("Thursday")
//         break
//     }
//      case 6:{
//         console.log("Friday")
//         break
//     }
//      case 7:{
//         console.log("saturday")
//         break
//     }
//     default:{
//         console.log("Invalid day")
//     }  
// }

// var arr = [1,2,3,4,5];
// var mulBy2=arr.map((n)=>n*2);
// console.log(mulBy2);
// var even = arr.filter((n)=>n%2==0);
// console.log(even);
// var sum = arr.reduce((tot,n)=>tot+n,0);
// console.log(sum);
// var evenSum = arr.filter((n)=>n%2==0)
//                  .reduce((tot,n)=>tot+n,0);
// console.log(evenSum);
// var evenTotal = arr.map((ele)=>(ele*2))
// console.log(evenTotal)

// var arr = [1,2];
// var newArr = [...arr,3,4,5];
// console.log(arr);
// console.log(newArr);

// var stud = [{name:"kiki",
//             mark:98
//             },
//             {
//              name:"divi",
//              mark:100
//             }
//             ];
// var newStud = [...stud,{name:"sree",mark:99}];
// console.log(newStud);

// var [m1,m2,m3,m4,m5] = [91,92,93,94,95];
// console.log(m1);
// console.log(m2);
// console.log(m3);
// console.log(m4);
// console.log(m5);
// var {name,email,mobile,mark,present} = {name:"kayal",
//      email:"kayal@example.com",
//       mobile:1234567890,
//        mark:90,
//         present:true
//     };
// console.log(name);
// console.log(email);
// console.log(mobile);
// console.log(mark);
// console.log(present);

// var arr = [1,2,3,4,5];
// for(let ind in arr){
//     console.log(ind);
// }

// var obj = {
//     name:"kiki",
//      mark:98,
//      email:"kiki@example.com"
//  }
// for (let key in obj){
//      console.log(key+":"+obj[key]);
//  }

// const result = (message) => {
//     console.log(message);
// }
// const add =(a,b,result) =>{
//     result(a+b);
// }
// add(10,20,result);

// const promise = new Promise((reject,resolve)=>{
//     setTimeout(()=>{
//     var success = true;
//     if(success){
//         return resolve("API Works")
//     }else{
//         return reject("Fetch Failed")
//     }
// },3000)
// })
// setTimeout(()=>{
//     console.log("Hello")},2000)
// promise.then((message)=>{console.log(message)})
//         .catch((err)=>{console.log(err)})

 const getData = ()=>{
   return fetch("https://jsonplaceholder.typicode.com/posts")
}
 getData().then((response)=> response.json())
          .then((data)=>console.log(data))
        .catch((err)=>console.log(err))

// const getData = async()=>{
   
//     try{
//     const response = await fetch("https://jsonplaceholder.typicode.com/posts");
//     const data = await response.json();
//     console.log(data);}
//     catch(err){
//         console.log(err);
//     }
   
// }
// getData();