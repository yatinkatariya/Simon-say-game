let gameSeq = [];
let userSeq = [];
let started = false;
let level = 0;
let h2 = document.querySelector("h2");
let btns = ["yellow", "red", "purpul", "green"];


document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("Game start");
        started = true;
        levelUp();
    }
});
function btnflash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash")
    }, 1000);
};
function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash")
    }, 250);
};
function levelUp() {
    userSeq=[];
    level++;
    h2.innerText = `Level ${level}`;
    let randomIx = Math.floor(Math.random() * 3);
    let randomCl = btns[randomIx];
    let randombtn = document.querySelector(`.${randomCl}`);
    btnflash(randombtn);
    gameSeq.push(randomCl);
};
function checkAns(idx){
    if(gameSeq[idx]===userSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        h2.innerHTML = `Game over!Your Score Was<b>${level}</b><br> Press any key to start a new game`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white";
        },500);
        setTimeout(function(){
        h2.innerText = `Higher Score is ${level}`;
        },300);
        Reset();
    };
}
function btnprees(){
    let btn=this;
    userflash(btn);
    userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);

};
let Allbtn = document.querySelectorAll(".btn");
for(btn of Allbtn){
    btn.addEventListener("click",btnprees);
}
function Reset(){
     started = false;
    gameSeq=[];
    userSeq=[];
    level=0;
}
