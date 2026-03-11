let display = document.getElementById("display");
let result = document.getElementById("result");
let themeToggle = document.getElementById("themeToggle");

function append(value){
display.value += value;
showResult();
}

function clearDisplay(){
display.value = "";
result.innerText = "";
}

function deleteLast(){
display.value = display.value.slice(0,-1);
showResult();
}

function calculate(){
try{
display.value = eval(display.value);
result.innerText = "";
}
catch{
display.value = "";
result.innerText = "Error";
}
}

function showResult(){
try{
if(display.value !== ""){
result.innerText = "=" + eval(display.value);
}
}
catch{
result.innerText = "";
}
}

document.addEventListener("keydown", function(e){

if((e.key >= "0" && e.key <= "9") || "+-*/.".includes(e.key)){
append(e.key);
}

else if(e.key === "Enter"){
calculate();
}

else if(e.key === "Backspace"){
deleteLast();
}

else if(e.key === "Escape"){
clearDisplay();
}

});

themeToggle.onclick = function(){

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
themeToggle.innerText = "☀️ Light Mode";
}
else{
themeToggle.innerText = "🌙 Dark Mode";
}

}