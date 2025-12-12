function getRandomInt(min, max) {
    const minCeil = Math.ceil(min);
    const maxFloor = Math.floor(max);
    return Math.floor(Math.random() * (maxFloor - minCeil) + minCeil);
}

export function generateListNumbers() {
    let counter = getRandomInt(20, 100);
    console.log('Counter', counter);
    let array = [];
    for (let i = 0; i < counter; i++) {
        array.push(getRandomInt(-100, 100));
    }
    return array;
}