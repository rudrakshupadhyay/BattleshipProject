import { initGame, getGameState, initBoard } from './app.js';
initGame();
function creatMatrix(element) {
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

function randerBoard(element, player) {
  const cells = element.children;
  for (let cell of cells) {
    cell.classList.remove('holdShip');
  }
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      if (player.board.matrix[r][c] !== null) {
        const index = r * 10 + c;
        cells[index].classList.add('holdShip');
      }
    }
  }
}
const startWindow = document.querySelector('.startWindow');
const gamebnt = document.querySelector('.gamebnt');
const boardMatrix = document.querySelector('.boardMatrix');
const randomBnt = document.querySelector('.randomBnt');
const launchbnt = document.querySelector('.launchbnt');
const fleetSetup = document.querySelector('.fleetSetup');
gamebnt.addEventListener('click', () => {
  startWindow.style.display = 'none';
});
randomBnt.addEventListener('click', () => {
  const state = getGameState();
  initBoard(state.currentTurn);
  randerBoard(boardMatrix, state.currentTurn);
});
launchbnt.addEventListener('click', () => {
  fleetSetup.style.display = "none";
});
creatMatrix(boardMatrix);
randerBoard(boardMatrix, getGameState().currentTurn);

export { initGame, getGameState };
