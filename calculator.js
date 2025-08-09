const numbering = document.getElementById("numbering");
const clear = document.getElementById("clear");
const a1 = document.getElementById("a1");
const a2 = document.getElementById("a2");
const a3 = document.getElementById("a3");
const a4 = document.getElementById("a4");
const a5 = document.getElementById("a5");
const a6 = document.getElementById("a6");
const a7 = document.getElementById("a7");
const a8 = document.getElementById("a8");
const a9 = document.getElementById("a9");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const multiple = document.getElementById("multiply");
const divide = document.getElementById("divide");
const equal = document.getElementById("equal");
const del = document.getElementById("del");

let op1 = 0;
let op2 = 0;
let op = "";
let result = 0;
let display="";
a1.onclick = function () {
    display = display + "1";
    numbering.value = display;
};
a2.onclick = function () {
    display = display + "2";
    numbering.value = display;
};
a3.onclick = function () {
    display = display + "3";
    numbering.value = display;
};
a4.onclick = function () {
    display = display + "4";
    numbering.value = display;
};
a5.onclick = function () {
    display = display + "5";
    numbering.value = display;
};
a6.onclick = function () {
    display = display + "6";
    numbering.value = display;
};
a7.onclick = function () {
    display = display + "7";
    numbering.value = display;
};
a8.onclick = function () {
    display = display + "8";
    numbering.value = display;
};
a9.onclick = function () {
    display = display + "9";
    numbering.value = display;
};
plus.onclick = function () {
    if(op=="") {
    op1 = Number(numbering.value);
        op = "+";
    }
    else {
        op2 = Number(numbering.value);
        if (op == "+") {
        op1 = op1 + op2;
        result = op1;
        }
        else if (op == "-") {
            op1 = op1 - op2;
            result = op1;
        }
        else if (op == "*") {
            op1 = op1 * op2;
            result = op1;
        }
        else {
            op1 = op1/op2;
            result = op1;
        }
        op = "+";
    }
    display = "";
    numbering.value = display;
};
minus.onclick = function () {
    if (op == "") {
        op1 = Number(numbering.value);
        op = "-";
        }
        else {
            op2 = Number(numbering.value);
            if (op == "+") {
            op1 = op1 + op2;
            result = op1;
            }
            else if (op == "-") {
                op1 = op1 - op2;
                result = op1;
            }
            else if (op == "*") {
                op1 = op1 * op2;
                result = op1;
            }
            else {
                op1 = op1/op2;
                result = op1;
            }
        op = "-";
        }
        display = "";
        numbering.value = display;
};
multiply.onclick = function () {
    if (op == "") {
        op1 = Number(numbering.value);
        op = "*";
        }
        else {
            op2 = Number(numbering.value);
            if (op == "+") {
            op1 = op1 + op2;
            result = op1;
            }
            else if (op == "-") {
                op1 = op1 - op2;
                result = op1;
            }
            else if (op == "*") {
                op1 = op1 * op2;
                result = op1;
            }
            else {
                op1 = op1/op2;
                result = op1;
            }
        op = "*";
        }
        display = "";
        numbering.value = display;
};
divide.onclick = function () {
    if (op == "") {
        op1 = Number(numbering.value);
        op = "/";
        }
        else {
            op2 = Number(numbering.value);
            if (op == "+") {
            op1 = op1 + op2;
            result = op1;
            }
            else if (op == "-") {
                op1 = op1 - op2;
                result = op1;
            }
            else if (op == "*") {
                op1 = op1 * op2;
                result = op1;
            }
            else {
                op1 = op1/op2;
                result = op1;
            }
        op = "/";
        }
        display = "";
        numbering.value = display;
};
equal.onclick = function () {
    op2 = Number(numbering.value);
            if (op == "+") {
            op1 = op1 + op2;
            result = op1;
            }
            else if (op == "-") {
                op1 = op1 - op2;
                result = op1;
            }
            else if (op == "*") {
                op1 = op1 * op2;
                result = op1;
            }
            else {
                op1 = op1/op2;
                result = op1;
            }
    numbering.value = op1;
    op = "";
};
del.onclick = function () {
    display = display.slice(0, -1);
    numbering.value = display;
};
clear.onclick = function () {
    display = "";
    numbering.value = display;
    op = "";
};