const isDebug = false;
console.log = (...args) => {
    if (isDebug) {
        console.log(...args);
    }
}
console.error = (...args) => {
    if (isDebug) {
        console.error(...args);
    }
}

App({
})
