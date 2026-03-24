import Player, { Ship } from './player.js';

const humanPlayer = new Player('human');
const computerPlayer = new Player('computer');

function putShip(player, x, y, len, direction) {
  const newShip = new Ship(len);
  return player.board.placeShip(newShip, x, y, direction);
}
function attack(player, x, y) {
  return player.board.receiveAttack(x, y);
}
function isLose(player) {
  return player.board.allShipSunk();
}
function initBoard(player) {
  const shipSizes = [5, 4, 3, 2];

  for (let len of shipSizes) {
    let placed = false;

    while (!placed) {
      const x = Math.floor(Math.random() * 10);
      const y = Math.floor(Math.random() * 10);
      const direction = Math.random() < 0.5 ? 'horizontal' : 'vertical';

      placed = putShip(player, x, y, len, direction);
    }
  }
}
function makeRandomAttack(player) {
  let currentstatus = 'invalid';
  let x;
  let y;
  while (currentstatus === 'invalid') {
    x = Math.floor(Math.random() * 10);
    y = Math.floor(Math.random() * 10);
    currentstatus = attack(player, x, y);
  }
  return { x, y, currentstatus };
}
