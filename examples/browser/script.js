import { SambungKataClient } from '../../dist/index.js';

const client = new SambungKataClient();

let gameId = null;
let currentWord = null;

const statusSpan = document.getElementById('status');
const currentWordDiv = document.getElementById('currentWord');
const messageDiv = document.getElementById('message');
const answerInput = document.getElementById('answerInput');
const submitBtn = document.getElementById('submitBtn');
const endBtn = document.getElementById('endBtn');
const logDiv = document.getElementById('log');
const langSelect = document.getElementById('langSelect');

function log(message, isError = false) {
  const p = document.createElement('p');
  p.textContent = message;
  p.style.color = isError ? 'red' : 'green';
  logDiv.appendChild(p);
  logDiv.scrollTop = logDiv.scrollHeight;
}

function setGameState(state) {
  statusSpan.textContent = state ? 'Game Berjalan' : 'Game Selesai';
  if (state && currentWord) {
    currentWordDiv.textContent = currentWord;
  } else {
    currentWordDiv.textContent = '-';
  }
  answerInput.disabled = !state;
  submitBtn.disabled = !state;
  endBtn.disabled = !state;
}

async function startGame() {
  const lang = langSelect.value;
  try {
    log(`Memulai game baru dengan bahasa: ${lang}...`);
    const response = await client.startGame({ lang });
    if (!response.success) throw new Error(response.error);
    
    gameId = response.data.gameId;
    currentWord = response.data.currentWord;
    messageDiv.textContent = response.data.message;
    
    setGameState(true);
    log(`Game dimulai! ID: ${gameId}, Kata pertama: ${currentWord}`);
    answerInput.value = '';
    answerInput.focus();
  } catch (err) {
    log(`Gagal memulai game: ${err.message}`, true);
  }
}

async function submitAnswer() {
  const answer = answerInput.value.trim();
  if (!answer) {
    log('Masukkan kata terlebih dahulu', true);
    return;
  }
  
  try {
    log(`Mengirim jawaban: ${answer}`);
    const response = await client.submitAnswer(gameId, answer);
    if (!response.success) throw new Error(response.error);
    
    currentWord = response.data.currentWord;
    messageDiv.textContent = response.data.message;
    setGameState(true);
    log(`Jawaban diterima! Total langkah: ${response.data.totalMoves}`);
    answerInput.value = '';
    answerInput.focus();
  } catch (err) {
    log(`Jawaban ditolak: ${err.message}`, true);
  }
}

async function endGame() {
  if (!gameId) return;
  try {
    log('Mengakhiri game...');
    const response = await client.endGame(gameId);
    if (!response.success) throw new Error(response.error);
    log(response.message);
    setGameState(false);
    gameId = null;
    currentWord = null;
    messageDiv.textContent = '';
  } catch (err) {
    log(`Gagal mengakhiri game: ${err.message}`, true);
  }
}

submitBtn.addEventListener('click', submitAnswer);
endBtn.addEventListener('click', endGame);
answerInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') submitAnswer();
});
langSelect.addEventListener('change', () => startGame());

startGame();