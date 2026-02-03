const listItems = document.querySelectorAll("p");

function toggleDone(e){
    if(!e.target.className){
        e.target.className = "done";
    } else {
        e.target.className = "";
    }
}

listItems.forEach((item) => {
    item.addEventListener("click", toggleDone);
});

const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");
    if(mySrc === "images/liberdog4-1.jpg"){
        myImage.setAttribute("src", "images/liberdog6.jpg");
    } else {
        myImage.setAttribute("src", "images/liberdog4-1.jpg");
    }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName(){
    const myName = prompt("Please enter your name.")
    if(!myName){
        setUserName();
    } else {
        localStorage.setItem("name", myName);
        myHeading.textContent = `${myName} is Learning About Numbers`;
    }
}

if(!localStorage.getItem("name")){
    setUserName();
} else {
    const storedName = localStorage.getItem("name");
    myHeading.textContent = `${storedName} is Learning About Numbers`;
}

myButton.addEventListener("click", () => {
    setUserName();
});