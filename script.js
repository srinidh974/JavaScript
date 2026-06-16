// console.log("hello hi");
// console.log(2 * 3);

// var a = 9;
// var b = "9";
// var c = "sri"
// var d = false
// var h = 111.89
// console.log(a + b);
// console.log(a - b);
// console.log(a ** b);
// console.log(a / b);
// console.log(a % b);
// console.log(c !== h);
// console.log(d);
// console.log(a === b);

// for (var i = 0; i <= 9; i++) {
//     console.log(i);
// }

// var leap = 2014
// if ((leap % 4 === 0 && leap % 100 !== 0) || (leap % 400 === 0)) {
//     console.log("its leap");
// }
// else {
//     console.log("its not leap");
// }

// var prime = 7
// var count = true;
// for (var i = 2; i <= prime ** (1 / 2); i++) {
//     if (prime % i === 0) {
//         count = false;
//     }

// }
// if (count === true) {
//     console.log("prime")
// }

// var arr = [10, 89, 45.90, "false", true]
// for (var i = 0; i < arr.length; i++) {
//     console.log(arr[i])
// }

// arr.push(123)//last add
// arr.pop(false)//lat remove
// arr.shift(345)//first remove
// arr.unshift("sdfg")//first add


// for (var i = 0; i < arr.length; i++) {
//     console.log(arr[i])
// }
// //spread operator-concat
// var arr1 = [10, 89, 45.90]
// var arr2 = [22, 34, 93]
// var arr3 = [100, ...arr1, 45.90, ...arr2]
// console.log(arr3)
// //objects
// var obj = [{
//     id: 1,
//     name: "sri",
//     age: 22

// },

// {
//     id: 2,
//     name: "srinidh",
//     age: 222
// },
// {
//     id: 9,
//     name: "srijaaa",
//     age: 90
// }

// ]

// console.log(obj[1].name)

// //functions

// function file() {
//     console.log("hi");
// }
// file()

// function add(a, b) {
//     console.log(a + b);
// }

// add(4, 8)

// function sub(a, b) {
//     console.log(a - b);
//     return -1;
// }

// console.log(sub(4, 8))

// const fun = function (a, b) {
//     console.log(a % b);

// }

// fun(10, 2);

// const arro = (a, b) => {
//     return a / b;
// }
// console.log(arro(6, 3))

// const arrow = (c, d) => c * d
// console.log(arrow(4, 5));
// //HTML-C++-TOKENIZATION
// //browser-bom,document-dom,console-,log

// let heading =document.getElementsByTagName("h1")
// console.log(heading[0].innerText);

const change = () =>{
    let display = document.getElementById("hello")
    display.innerHTML = "riya came"
    display.style.backgroundColor = "red"
    display.style.color = "white"
}