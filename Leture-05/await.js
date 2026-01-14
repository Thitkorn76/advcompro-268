function promiseTimeout(ms) {
    return new Promise((resolve, reject) => {
        setTimeout(resolve, ms)
    });
}

async function run() {
    
    console.log("Start!!");
    // logic
    await promiseTimeout(2000);
    // try take of await and compare
    console.log("Stop!!");
}

console.log("Before run");
run();
console.log("After run");