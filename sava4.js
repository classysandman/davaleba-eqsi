function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function findSeven(target) {
    while (true) {
        const random = Math.floor(Math.random() * 20) + 1;
        console.log(`generirda: ${random}`);
        if (random === target) {
            break;
        }
        await sleep(1000);
    }
}

findSeven(7);