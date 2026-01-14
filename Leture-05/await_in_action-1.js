function promiseTimeout(ms) {
    return new Promise((resolve, reject) => {
        setTimeout(resolve, ms)
    });
}

async function longRunningOperation(params) {
    return 42;
}

async function run(params) {
    console.log("Start!!");
    await promiseTimeout(2000);
    // try to take await out and see
    const response = await longRunningOperation();
    console.log(response);

    console.log("Stop!!");
}
run();