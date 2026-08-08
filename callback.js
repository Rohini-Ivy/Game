/*
    function sum(a, b) {
    console.log(a + b);
}
function calculate(a, b, sumCallback) 
{
sumCallback(a, b);
}
calculate(5,10, sum);

//call backs
function getData(dataId,getNextData){
    setTimeout(() => {
        console.log("data is fetched",dataId);
        if(getNextData){
            getNextData();
        }
    },2000);
}
getData(1,()=>{
    getData(2,()=>{
        getData(3,()=>{
            console.log("all data is fetched");
        });
    });
});
*/
let promise = new Promise((resolve, reject) => {
console.log("promise is pending");
});
