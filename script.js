let number = 0;

let counterEl = document.getElementById("counter");

let minusEl = document.getElementById("minus");

let resetEl = document.getElementById("reset");

let plusEl = document.getElementById("plus");



minusEl.addEventListener("click", () => {
    number--;
    counterEl.textContent = number;
    
    if(number < 0){

        counterEl.style.color = "red"

    }else if(number === 0){

        counterEl.style.color = "black"
    }
})

plusEl.addEventListener("click", () => {
    number++;
    counterEl.textContent = number;
    
    if(number > 0){

        counterEl.style.color = "green"

    } else if(number === 0){

        counterEl.style.color = "black"
    }
})

resetEl.addEventListener("click", () => {
    number = 0;
    counterEl.textContent = number;
    
    resetEl.blur();

    if(number === 0){

        counterEl.style.color = "black"

    }
})