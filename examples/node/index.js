import { SambungKataClient } from '@devnovaa-id/sambung-kata';

async function main() {
  const client = new SambungKataClient();

  try {
    // 1. Start game dalam bahasa Inggris
    console.log('🔄 Memulai game (English)...');
    const start = await client.startGame({ lang: 'en' });
    if (!start.success) throw new Error(start.error);
    console.log(`✅ Game dimulai! Game ID: ${start.data.gameId}`);
    console.log(`📝 Kata pertama: ${start.data.currentWord}`);
    console.log(`💡 Petunjuk: ${start.data.message}\n`);

    let gameId = start.data.gameId;
    let currentWord = start.data.currentWord;

    // 2. Jawab dengan kata yang valid
    const jawaban = 'retry';
    console.log(`🔤 Menjawab dengan: "${jawaban}"`);
    const answer = await client.submitAnswer(gameId, jawaban);
    if (!answer.success) throw new Error(answer.error);
    console.log(`✅ Jawaban diterima! Total langkah: ${answer.data.totalMoves}`);
    console.log(`📝 Kata saat ini: ${answer.data.currentWord}`);
    console.log(`💡 ${answer.data.message}\n`);

    // 3. Lanjutkan game (refresh state)
    console.log(`🔄 Melanjutkan game...`);
    const continueGame = await client.continueGame(gameId);
    if (!continueGame.success) throw new Error(continueGame.error);
    console.log(`✅ State game: ${continueGame.data.totalMoves} langkah, kata terakhir: ${continueGame.data.currentWord}\n`);

    // 4. Akhiri game
    console.log(`🏁 Mengakhiri game...`);
    const end = await client.endGame(gameId);
    if (!end.success) throw new Error(end.error);
    console.log(`✅ ${end.message}`);
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

main();