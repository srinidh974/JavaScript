console.log("hello hi");
console.log(2 * 3);

var a = 9;
var b = "9";
var c = "sri"
var d = false
var h = 111.89
console.log(a + b);
console.log(a - b);
console.log(a ** b);
console.log(a / b);
console.log(a % b);
console.log(c !== h);
console.log(d);
console.log(a === b);

for (var i = 0; i <= 9; i++) {
    console.log(i);
}

var leap = 2014
if ((leap % 4 === 0 && leap % 100 !== 0) || (leap % 400 === 0)) {
    console.log("its leap");
}
else {
    console.log("its not leap");
}

var prime = 7
var count = true;
for (var i = 2; i <= prime ** (1 / 2); i++) {
    if (prime % i === 0) {
        count = false;
    }

}
if (count === true) {
    console.log("prime")
}