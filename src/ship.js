export default class Ship {
  constructor(length) {
    this.numhit = 0;
    this.length = length;
  }
  hit() {
    if (this.numhit < this.length) {
      this.numhit++;
    }
  }
  isSunk() {
    return this.numhit >= this.length;
  }
}
