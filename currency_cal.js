const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
;

const dropdowns = document.querySelectorAll("select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

for(let select of  dropdowns){
    for( let CurrCode in countryList){
        let newOPtion = document.createElement("option");
        newOPtion.innerText = CurrCode;
        newOPtion.value = CurrCode;
        if( select.name =="from" && CurrCode=="USD"){
            newOPtion.selected="selected";
        }
        if( select.name =="to" && CurrCode=="INR"){
            newOPtion.selected="selected";
        }
        select.append(newOPtion);
    }

select.addEventListener("change", async (evt) =>
{
    updateFlag(evt.target);
});
}

const updateFlag = (element) => {
let CurrCode =element.value;
let countryCode= countryList[CurrCode];
let newSrc =`https://flagsapi.com/${countryCode}/flat/64.png`;
let img =element.parentElement.querySelector("img");
if(img){
img.src=newSrc;
}
};

btn.addEventListener("click",  async (evt) => {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal= amount.value;
if(amtVal === " " || amtVal < 1){
    amtVal = 1;
    amount.value = "1";
}
//console.log(fromCurr.value,toCurr.value);
const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;

let response = await fetch(URL);
let data= await response.json();

let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

let finalAmount = amtVal * rate;
msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} $ {toCurr.value}`;
});


