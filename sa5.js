function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function countdown(random, ms) {
    let current = random;
    while (current >= 0) {
        console.log(current);
        await sleep(ms);
        current--;
    }
}

countdown(17, 1000);