let minusbtn = document.getElementById("minusbtn");
let result = document.getElementById("result");
let plusbtn = document.getElementById("plusbtn");



plusbtn.addEventListener("click", () => {
    if (result.innerText <=20) {
        result.innerText++;   
    }
});


minusbtn.addEventListener("click", () => {
    if (result.innerText >=1) {
        result.innerText--;  
    }
    else{
        alert("R NaI")
    }
});



let heading = document.querySelectorAll(".heading");
//console.log(heading);

const arr = Array.from(heading);
//console.log(arr);


arr.map((item) => {
    let counter = 0;
    function count () {
        counter++;
        item.innerText = counter++;
        if (counter == item.dataset.number) {
            clearInterval(stop);

            
        }
    }

    let stop = setInterval (function () {
        count();

    }, 1000 / item.dataset.number);

});



