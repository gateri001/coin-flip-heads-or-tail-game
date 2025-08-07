const coin = document.querySelector("#coin");
const button = document.querySelector("#flip");
const statuslabel = document.querySelector("#status");
const heads = document.querySelector("#headcount");
const tails = document.querySelector("#tailcount");

let headcount = 0;
let tailcount = 0;


function processResult(result){
    if(result == "heads"){
        headcount++;
        heads.innerHTML = headcount;
    } else {
        tailcount++;
        tails.innerHTML = tailcount;
    }

    statuslabel.innerText = result.toUpperCase();
}

function flipcoin(){
    const random = Math.random();
    const result = random < 0.5 ? 'heads': "tails"

    setTimeout(() => {
        coin.setAttribute("class", "animate-" + result);

        setTimeout(() => {
            processResult(result);
        }, 2900);
    }, 100)

}
button.addEventListener("click", flipcoin)