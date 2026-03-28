import Player, { Ship } from './player.js';

function putShip(player, x, y, len, direction) {
  const newShip = new Ship(len);
  return player.board.placeShip(newShip, x, y, direction);
}
function attack(player, x, y) {
  return player.board.receiveAttack(x, y);
}
function isLose(player) {
  return player.board.allShipsSunk();
}
function switchPlayer() {
  currentTurn = currentTurn === player2 ? player1 : player2;
}
function isGameOver(defender) {
  if (isLose(defender)) {
    winner = currentTurn;
    gameOver = true;
  }
}
function initBoard(player) {
  player.board.clear();
  const shipSizes = [5, 4, 3, 2];
  const boardSize = player.board.size;
  for (let len of shipSizes) {
    let placed = false;

    while (!placed) {
      const x = Math.floor(Math.random() * boardSize);
      const y = Math.floor(Math.random() * boardSize);
      const direction = Math.random() < 0.5 ? 'horizontal' : 'vertical';

      placed = putShip(player, x, y, len, direction);
    }
  }
}
function makeRandomAttack(player) {
  if (gameOver) return;
  let currentstatus = 'invalid';
  let x;
  let y;
  const boardSize = player.board.size;
  while (currentstatus === 'invalid') {
    x = Math.floor(Math.random() * boardSize);
    y = Math.floor(Math.random() * boardSize);
    currentstatus = attack(player, x, y);
  }
  isGameOver(player);
  if (!gameOver) switchPlayer();
  return { x, y, currentstatus };
}
function manualAttack(player, x, y) {
  if (gameOver) return;
  if (currentTurn.type === 'computer') return;
  const status = attack(player, x, y);
  if (status === 'invalid') return;
  isGameOver(player);
  if (!gameOver) switchPlayer();
  return status;
}
function initGame() {
  player1 = new Player('human');
  player2 = new Player('computer');
  currentTurn = player1;
  gameOver = false;
  winner = null;
  initBoard(player1);
  initBoard(player2);
}
function getGameState() {
  return { currentTurn, gameOver, winner, player1, player2 };
}
let player1;
let player2;
let currentTurn;
let gameOver;
let winner;
export { initGame, getGameState, initBoard, manualAttack,makeRandomAttack };
