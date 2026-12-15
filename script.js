
let inp1 = document.getElementById("inp1");
let btn = document.getElementById("btn");
let minus = document.getElementById("minus");
let plus = document.getElementById("plus");
let number = document.getElementById("number");
let color = document.getElementById("color");

let a = 0;

btn.onclick = () => {
    a = Number(inp1.value);
    number.textContent = a;
};

plus.onclick = () => {
    a++;
    number.textContent = a;

    plus.style.backgroundColor = "green";

    setTimeout(() => {
        plus.style.backgroundColor = "";
    }, 50);
};

minus.onclick = () => {
    a--;
    number.textContent = a;

    minus.style.backgroundColor = "red";

    setTimeout(() => {
        minus.style.backgroundColor = "";
    }, 50);
};

color.oninput = () => {
    number.style.color = color.value;
};
