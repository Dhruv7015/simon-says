// let div = document.querySelector("div");
// let ul = document.querySelector("ul");
// let lis = document.querySelectorAll("li");

// const { useState } = require("react");

// div.addEventListener("click", function() {
//     console.log("div was clicked");
// })

// ul.addEventListener("click", function(event) {
//     event.stopPropagation();
//     console.log("ul was clicked");
// })

// for(li of lis) {
//     li.addEventListener("click", function() {
//         event.stopPropagation();
//         console.log("li was clicked");
//     })
// }


// let inp = document.querySelector("input");
// let btn = document.querySelector("button");
// let ul = document.querySelector("ul");

// btn.addEventListener("click", function() {
//     let newTask = document.createElement("li");
//     newTask.textContent = inp.value;
//     let delBtn = document.createElement("button");
//     delBtn.innerText = "Delete";
//     delBtn.classList.add("delete");
//     ul.append(newTask);

//     newTask.appendChild(delBtn);
//     inp.value = "";
// });

// // let delBtns = document.querySelectorAll(".delete");
// // for(delBt of delBtns) {
// //     delBt.addEventListener("click", function() {
// //         let par = this.parentElement;
// //         par.remove();
// //     })
// // }


// ul.addEventListener("click", function(event) {
//     if(event.target.nodeName=="BUTTON") {
//         let listItm = event.target.parentElement;
//         listItm.remove();
//         console.log("delete");
//     }
// })

let gameSequ = [];
let userSequ = [];
let btns = ["yellow", "pink", "purple", "blue"];

let highest = 0;
let level = 0;
let gameSt = false;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function() {
    if(gameSt==false) {
        console.log("game started");
        gameSt = true;

        levelUp();
    }
})

// document.addEventListener("click", function() {
//     console.log("game started");
// })

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function() {
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp() {
    userSequ = []
    level++;
    h2.innerText = `Level ${level}`;

    let randomInd = Math.floor(Math.random() * btns.length);
    let randColor = btns[randomInd];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSequ.push(randColor);
    console.log(gameSequ);
    btnFlash(randBtn);

}

function checkAns(idx) {
    if (userSequ[idx] === gameSequ[idx]) {
        if (userSequ.length == gameSequ.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game Over! Your score <b>${level}</b> <b>Press Any Key to Restart</b> `;
        document.querySelector("body").classList.add("red");
        setTimeout(function() {
            document.querySelector("body").classList.remove("red");
        }, 500);
        // highest = Math.max(level,highest);
        // document.getElementById("highest").textContent = highest;
        resetGame();
    }
    highest = Math.max(level,highest);
    document.getElementById("highest").textContent = highest;
}

function btnPress() {
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    console.log(userColor);
    userSequ.push(userColor);

    checkAns(userSequ.length - 1);
}

function resetGame() {
    gameSt = false;
    gameSequ = [];
    userSequ = [];
    level = 0;
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}