import Ship from './ship.js';

export default class Gameboard {
  // 1 --> already miss , null --> empty
  constructor() {
    this.size = 10;
    this.matrix = Array.from({ length: this.size }, () =>
      Array.from({ length: this.size }, () => null),
    );
    this.shipsList = [];
    this.missedElement = Array.from({ length: this.size }, () =>
      Array.from({ length: this.size }, () => false),
    );
    this.attackedElement = Array.from({ length: this.size }, () =>
      Array.from({ length: this.size }, () => false),
    );
  }
  placeShip(ship, x, y, direction) {
    if (this.shipsList.length >= 4) return false;
    const len = ship.length;

    if (x < 0 || y < 0) return false;

    if (direction === 'horizontal' && y + len > this.size) return false;
    if (direction === 'vertical' && x + len > this.size) return false;

    // overlap check
    for (let i = 0; i < len; i++) {
      const r = direction === 'horizontal' ? x : x + i;
      const c = direction === 'horizontal' ? y + i : y;

      if (this.matrix[r][c] !== null) return false;
    }

    // placement
    for (let i = 0; i < len; i++) {
      const r = direction === 'horizontal' ? x : x + i;
      const c = direction === 'horizontal' ? y + i : y;
      this.matrix[r][c] = ship;
    }

    this.shipsList.push(ship);
    return true;
  }
  receiveAttack(x, y) {
    if (x < 0 || x >= this.size || y < 0 || y >= this.size) return 'invalid';
    if (this.missedElement[x][y]) {
      return 'invalid';
    } else if (this.attackedElement[x][y]) {
      return 'invalid';
    } else if (this.matrix[x][y] === null) {
      this.missedElement[x][y] = true;
      return 'miss';
    } else {
      this.matrix[x][y].hit();
      this.attackedElement[x][y] = true;
      return 'hit';
    }
  }
  allShipsSunk() {
    return this.shipsList.every((ship) => ship.isSunk());
  }
  clear() {
    for (let r = 0; r < this.size; r++) {
      for (let c = 0; c < this.size; c++) {
        this.matrix[r][c] = null;
        this.attackedElement[r][c] = false;
        this.missedElement[r][c] = false;
      }
    }
    this.shipsList = [];
  }
}
export { Ship };
