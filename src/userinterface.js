import {
  initGame,
  getGameState,
  initBoard,
  manualAttack,
  makeRandomAttack,
} from './app.js';
initGame();

function createMatrix(element) {
  console.log(element);
  element.innerHTML = '';
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.row = r;
      cell.dataset.col = c;
      element.appendChild(cell);
    }
  }
}
function updateCurrentPlayer() {
  currPlayerName.textContent = getGameState().currentTurn.type;
}
function updateScore() {
  const state = getGameState();
  const ships1 = state.player1.board.shipsList;
  const ships2 = state.player2.board.shipsList;
  let cnt1 = 0;
  for (let it of ships1) {
    cnt1 += it.numhit;
  }
  let cnt2 = 0;
  for (let it of ships2) {
    cnt2 += it.numhit;
  }
  let missNum1 = 0;
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      if (state.player1.board.missedElement[r][c]) {
        missNum1++;
      }
    }
  }
  let missNum2 = 0;
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      if (state.player2.board.missedElement[r][c]) {
        missNum2++;
      }
    }
  }
  Hit1.textContent = String(cnt1);
  Miss1.textContent = String(missNum1);
  Hit2.textContent = String(cnt2);
  Miss2.textContent = String(missNum2);
}
function updateWinner() {
  if (getGameState().gameOver) {
    gameStatus.textContent = `${getGameState().winner.type} is Winner`;
  } else {
    gameStatus.textContent = 'Game On';
  }
}

function renderBoard(element, player) {
  const cells = element.children;
  const playetSize = player.board.size;
  for (let cell of cells) {
    cell.classList.remove('holdShip');
  }
  for (let r = 0; r < playetSize; r++) {
    for (let c = 0; c < playetSize; c++) {
      if (player.board.matrix[r][c] !== null) {
        const index = r * playetSize + c;
        cells[index].classList.add('holdShip');
      }
    }
  }
}
function renderCurrentBoard(element, player) {
  const cells = element.children;
  for (let cell of cells) {
    cell.classList.remove('missCell');
    cell.classList.remove('attackedCell');
  }
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      if (player.board.missedElement[r][c]) {
        const index = r * 10 + c;
        cells[index].classList.add('missCell');
      }
      if (player.board.attackedElement[r][c]) {
        const index = r * 10 + c;
        cells[index].classList.add('attackedCell');
      }
    }
  }
}
function makeComputerAttack() {
  if (getGameState().currentTurn.type !== 'computer') return;
  const play1 = getGameState().player1;
  const play2 = getGameState().player2;
  let enemy = getGameState().currentTurn === play1 ? play2 : play1;
  makeRandomAttack(enemy);
  renderCurrentBoard(yourboardMatrix, enemy);
  updateCurrentPlayer();
  updateScore();
  updateWinner();
}
const startWindow = document.querySelector('.startWindow');
const gamebnt = document.querySelector('.gamebnt');
const boardMatrix = document.querySelector('.boardMatrix');
const randomBnt = document.querySelector('.randomBnt');
const launchbnt = document.querySelector('.launchbnt');
const fleetSetup = document.querySelector('.fleetSetup');
const yourboardMatrix = document.querySelector('.yourboardMatrix');
const computerboardMatrix = document.querySelector('.computerboardMatrix');
const gameWindow = document.querySelector('.gameWindow');
const currPlayerName = document.querySelector('.currPlayerName');
const Hit1 = document.getElementById('Hit1');
const Miss1 = document.getElementById('Miss1');
const Hit2 = document.getElementById('Hit2');
const Miss2 = document.getElementById('Miss2');
const gameStatus = document.querySelector('.gameStatus');
const restartbnt = document.querySelector('.restartbnt');
gamebnt.addEventListener('click', () => {
  startWindow.classList.add('hidden');
  fleetSetup.classList.remove('hidden');
});
randomBnt.addEventListener('click', () => {
  const state = getGameState();
  initBoard(state.currentTurn);
  renderBoard(boardMatrix, state.currentTurn);
  renderBoard(yourboardMatrix, state.currentTurn);
});
launchbnt.addEventListener('click', () => {
  fleetSetup.classList.add('hidden');
  gameWindow.classList.remove('hidden');
});
computerboardMatrix.addEventListener('click', (e) => {
  if (e.target.classList.contains('cell')) {
    if (getGameState().currentTurn.type !== 'human') return;
    const x = Number(e.target.dataset.row);
    const y = Number(e.target.dataset.col);
    const play1 = getGameState().player1;
    const play2 = getGameState().player2;
    let enemy = getGameState().currentTurn === play1 ? play2 : play1;
    manualAttack(enemy, x, y);
    renderCurrentBoard(computerboardMatrix, enemy);
    updateCurrentPlayer();
    updateScore();
    updateWinner();
    makeComputerAttack();
  }
});
restartbnt.addEventListener('click', () => {
  initGame();
  renderBoard(yourboardMatrix, getGameState().currentTurn);
  updateCurrentPlayer();
  updateScore();
  updateWinner();
  renderCurrentBoard(yourboardMatrix, getGameState().player1);
  renderCurrentBoard(computerboardMatrix, getGameState().player2);
});
createMatrix(boardMatrix);
createMatrix(yourboardMatrix);
createMatrix(computerboardMatrix);
renderBoard(boardMatrix, getGameState().currentTurn);
renderBoard(yourboardMatrix, getGameState().currentTurn);
console.log(getGameState().player2.board.matrix);
updateCurrentPlayer();
updateScore();

export { initGame, getGameState };
