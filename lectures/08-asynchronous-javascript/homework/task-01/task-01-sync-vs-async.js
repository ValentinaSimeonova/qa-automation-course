function logSynchronousFlow() {
  console.log("Start");
  console.log("Middle");
  console.log("End");
}

function delayedLog(message, delayMs) {
  setTimeout(function () {
    console.log(message);
  }, delayMs);
}

function delay(ms) {
  return new Promise(function (resolve, rejected) {
    setTimeout(function () {
      resolve(true);
    }, ms);
  });
}
logSynchronousFlow();
console.log("Before delay");
delayedLog("After 1000ms", 1000);
console.log("After scheduling delay");

delay(2000).then(() => console.log("Delay finished after 2s"));

// new Promise(...) creates a Promise that you can await or use with .then()
//setTimeout waits for the given number of milliseconds
//After the timeout, resolve(true) tells JavaScript that the Promise is finished

export { delayedLog, delay };
