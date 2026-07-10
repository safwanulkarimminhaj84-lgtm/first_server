console.log("first line")
setTimeout(()=> {
    console.log("Second line ")
},2000)
console.log("second line")
console.log("Third line")
const m=setInterval(()=>{
    console.log("This will pint every 2 seconds");
}, 2000)

setTimeout(()=>{
    clearInterval(m);
    console.log("Interval stopped after 10 seconds");
},1000)









