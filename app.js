const heading = document.getElementById("number");

let currentValue = parseInt(heading.textContent);

// parseInt -> stringdan numberga o'tkazish uchun ishlatiladi

function incrementCounter() {
  currentValue++;

  heading.textContent = currentValue;
  




}

function decrementCouter(){
 currentValue--;
  heading.textContent = currentValue;
}



function setZero(){
 currentValue =0;
  heading.textContent = currentValue;
  }

