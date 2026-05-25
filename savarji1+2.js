console.log("1");
setTimeout(() => console.log("2"), 100);
setTimeout(() => console.log("3"), 0);
Promise.resolve().then(() => console.log("4"));
console.log("5");

log = 1,5,4,3,2




console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => {
    console.log("3");
    setTimeout(() => console.log("4"), 0);
});
console.log("5");

log - 1,5,3,2,4