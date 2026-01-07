// var userCityname =prompt("Enter YOur City Name");
// var cleanCity = ["Karachi", "Islamabad", "Lahore", "Punjab"]
// userCityname = userCityname.toUpperCase();
// for (var i=0 ; i<cleanCity.length ; i++){
//     if(userCityname = cleanCity){
//         alert("yeh this is Clean City");
//         break
//     }
// }


// var userCommonnames = prompt("ENter Common Name");
// var commonnames =["Loin", "dog", "Cat", "Cheta", "Bird", "parrot", "Child", "How"]
// userCommonnames = userCommonnames.toUpperCase();
// for (var i=0 ; i<commonnames.length ; i++) {
//     if(commonnames == userCommonnames){
//         alert("yeh it is");
//         break
//     }
//     else{
//         alert("not in the list");
//         break
//     }
// }

// var username =prompt("Enter your name");
// firtschar = username.slice(0,1);
// remainChar =username.slice(1)
// firtschar = firtschar.toUpperCase();
// remainChar =remainChar.toLowerCase();
// var final = firtschar + remainChar
// alert(final);

// var namesArr = ["Hassan", "Ali", "Saad", "Zain", "Taha", "Saim"]
// var spliceNamearr = namesArr.splice(2,1,"hasnain")
// console.log(namesArr);

// var namesArr = ["Hassan", "Ali", "Saad", "Zain", "Taha", "Saim"]
// var sliceNam = namesArr.slice(3,6)
// console.log(sliceNam);

// var namesArr = ["Hassan", "Ali", "Saad", "Zain", "Taha", "Saim"];
// var ansNames ="Saad"

// var correctMatch = false;
// for(var i=0 ; i<=namesArr.length ; i++){
//    if(ansNames === namesArr[i]){
//     correctMatch = true;
//     alert("this is correct");
//    }
// }
//    if(correctMatch === false){
//     alert("this is incorrect");
//    }

// var cleanestCities = ["Hassan", "Ali", "Saad", "Zain", "Taha", "Saim"];
// var cityToCheck = "Zain";



// var matchFound = false;
//  for (var i = 0; i <=cleanestCities.length; i++){
//  if (cityToCheck === cleanestCities[i]) {
//  matchFound = true;
//  alert("It's one of the cleanest cities"); 
//  }
//  }
//  if (matchFound === false) {
//  alert("It's not on the list");
//  }

//  var firstNames = ["This is Elon", "Upchuck ", "Lojack "];
//  var lastNames = ["Zzz", "Burp", "Dogbone", "Droop"];
//  var fullNames = [];
//  for (var i = 0; i < firstNames.length; i++) {
//  for (var j = 0; j < lastNames.length; j++) {
//      fullNames.push(firstNames[i] + lastNames[j]);
//      console.log(fullNames)
//  }
//  }

// var month = prompt("Enter a month");
//   var charsInMonth = month.length;
//   if (charsInMonth > 3) {
// monthAbbrev = month.slice(0, 3)
// console.log(monthAbbrev)
//  }

// var name1 = ["hasnain"]
// var result = name1.slice(0,6)
// console.log(result)



// var greeting = "Hello, there."
// greetUser(greeting);

// function greetUser(how) {
// alert(greeting);
// // }
// function userage(age){
//     var age = 40
//     alert(age);
// }

// userage();

// function valueasign(a, b){
//     final = a+b
//     console.log(final)
//     return final;
    
    
// }
// valueasign(2,5)

// const multifunction = (a,b) => {
//  mult = a * b
//  console.log(mult)
// }

// multifunction(2,6);




// var Arr = ("Hello how are you Hello How are you Hello") 
// var newArr = Arr.replaceAll("Hello","hi")
// console.log(newArr);


// var numbers = (1.9)
// numbersNew = Math.floor(numbers);
// console.warn(numbersNew)


// var numberqq = 44.210
// var newnum = numberqq.toFixed(1)
// console.log(newnum)

// function mynamesum(fname,lname){
//     console.log("Sum of first and last name");
//     console.log(fname)
// }

// mynamesum("hasnain","Ansari")


    
    const togglePassword = document.getElementById("togglePassword");
    const password = document.getElementById("password");

         function showpass() {
        if (password.type === "password") {
            password.type = "text";

        } else {
            password.type = "password";

        }
    };


// const inputnumber = document.getElementById("numberInput")

// function checkforeven(){
//     if("numberInput" %2)
        

//         }


    const numberInput = document.getElementById("numberInput");
    const evenBtn = document.getElementById("evenBtn");
    const oddBtn = document.getElementById("oddBtn");
    const primeBtn = document.getElementById("primeBtn");
    const result = document.getElementById("result");

    // Even Check
     function evencheck(){
        const num = Number(numberInput.value);

        if (numberInput.value === "") {
            result.innerText = "Please enter a number";
            return;
        }

        if (num % 2 === 0) {
            result.innerText = num + " is an Even number";
        } else {
            result.innerText = num + " is NOT an Even number";
        }
    };

    // Odd Check
     function oddcheck() {
        const num = Number(numberInput.value);

        if (numberInput.value === "") {
            result.innerText = "Please enter a number";
            return;
        }

        if (num % 2 !== 0) {
            result.innerText = num + " is an Odd number";
        } else {
            result.innerText = num + " is NOT an Odd number";
        }
    };

    // Prime Check
     function primecheck() {
        const num = Number(numberInput.value);

        if (numberInput.value === "") {
            result.innerText = "Please enter a number";
            return;
        }

        if (num <= 1) {
            result.innerText = num + " is NOT a Prime number";
            return;
        }

        let isPrime = true;

        for (let i = 2; i < num; i++) {
            if (num % i === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            result.innerText = num + " is a Prime number";
        } else {
            result.innerText = num + " is NOT a Prime number";
        }
    };




