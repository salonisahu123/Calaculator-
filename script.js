let input = document.getElementById("inputbox");
let buttons = document.querySelectorAll("button");

let string = "";
let arr = Array.from(buttons);

arr.forEach(button => {
  button.addEventListener("click", (e) => {
    let btnValue = e.target.innerHTML;

    if (btnValue === "=") {
      try {
        // Replace symbols with JS operators
        string = string.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
        string = eval(string);
        input.value = string;
      } catch {
        input.value = "Error";
        string = "";
      }
    } 
    else if (btnValue === "AC") {
      string = "";
      input.value = "";
    } 
    else if (btnValue === "DEL") {
      string = string.slice(0, -1);
      input.value = string;
    } 
    else {
      string += btnValue;
      input.value = string;
    }
  });
});
