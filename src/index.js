// index.js
import './styles.css';
import Gameboard from './gameboard.js';
window.Gameboard = Gameboard;
console.log('greeting');
let a = new Gameboard();
console.log(a.matrix);
