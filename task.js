// Варіант 1: Async / Await (активний за замовчуванням)
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runWithAsyncAwait() {
  const newWin = window.open("", "", "width=300,height=300");

  await delay(2000);
  newWin.resizeTo(500, 500);

  await delay(2000);
  newWin.moveTo(200, 200);

  await delay(2000);
  newWin.close();
}

runWithAsyncAwait();

/*
// Варіант 2: Promises
function runWithPromises() {
  const newWin = window.open("", "", "width=300,height=300");

  delay(2000)
    .then(() => {
      newWin.resizeTo(500, 500);
      return delay(2000);
    })
    .then(() => {
      newWin.moveTo(200, 200);
      return delay(2000);
    })
    .then(() => {
      newWin.close();
    });
}
*/

/*
// Варіант 3: Callback (setTimeout)
function runWithCallbacks() {
  const newWin = window.open("", "", "width=300,height=300");

  setTimeout(() => {
    newWin.resizeTo(500, 500);

    setTimeout(() => {
      newWin.moveTo(200, 200);

      setTimeout(() => {
        newWin.close();
      }, 2000);
    }, 2000);
  }, 2000);
}
*/
