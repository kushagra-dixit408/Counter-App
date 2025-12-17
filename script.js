let countvalue = document.getElementById("count-value");

let count = 0;

function increment(){
    count++;
    countvalue.innerText = count;
}

function decrement(){
    count--;
    countvalue.innerText = count;
}

function Reset(){
    count = 0;
    countvalue.innerText = count;
}