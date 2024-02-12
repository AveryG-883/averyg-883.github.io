const canvas = document.getElementById("game-canvas");
const sidebar = document.getElementById("sidebar");

const worldWidth = 12;
const worldHeight = 20;
const tileSize = 30;

const dspWidth = worldWidth * tileSize;
const dspHeight = worldHeight * tileSize;
const ratio = window.innerHeight / dspHeight;
const styleWidth = dspWidth * ratio;
const styleHeight = dspHeight * ratio;

canvas.width = dspWidth;
canvas.height = dspHeight;

canvas.style.width = styleWidth + 'px';
canvas.style.height = styleHeight + 'px';

canvas.style.position = 'fixed'
canvas.style.top = '0px';
canvas.style.left = (window.innerWidth - styleWidth) / 2 + 'px';
sidebar.style.width = (window.innerWidth - styleWidth) / 2 + 'px';

const ctx = canvas.getContext('2d');