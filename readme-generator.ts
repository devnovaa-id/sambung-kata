import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf-8'));

const readmeContent = `# ${packageJson.name}

${packageJson.description}

Library ini menyediakan antarmuka yang sederhana untuk bermain **Sambung Kata** menggunakan API dari [devnova.icu](https://api.devnova.icu). Dapat digunakan di **Node.js**, **React**, **browser**, dan **serverless** (Vercel, Netlify, Cloudflare Workers, dll).

## Fitur

- ✅ TypeScript support
- ✅ Zero dependencies (menggunakan native \`fetch\`)
- ✅ Mendukung ESM dan CommonJS
- ✅ Universal: berjalan di Node.js 18+, browser modern, dan lingkungan serverless
- ✅ Error handling yang baik

## Instalasi

\`\`\`bash
npm install ${packageJson.name}
\`\`\`

Atau menggunakan yarn:

\`\`\`bash
yarn add ${packageJson.name}
\`\`\`

## Penggunaan

### Node.js (ESM)

\`\`\`javascript
import { SambungKataClient } from '${packageJson.name}';

const client = new SambungKataClient();

async function main() {
  // Mulai game
  const start = await client.startGame();
  console.log(start.data.currentWord); // "kilat"

  // Jawab dengan kata
  const answer = await client.submitAnswer(start.data.gameId, 'atap');
  console.log(answer.data.totalMoves); // 1

  // Lanjutkan game (refresh state)
  const continueGame = await client.continueGame(start.data.gameId);
  console.log(continueGame.data.currentWord);

  // Akhiri game
  await client.endGame(start.data.gameId);
}

main();
\`\`\`

### Node.js (CommonJS)

\`\`\`javascript
const { SambungKataClient } = require('${packageJson.name}');

const client = new SambungKataClient();
// ... sama seperti di atas
\`\`\`

### React (dengan bundler)

\`\`\`jsx
import { useEffect, useState } from 'react';
import { SambungKataClient } from '${packageJson.name}';

function Game() {
  const [game, setGame] = useState(null);
  const [answer, setAnswer] = useState('');
  const client = new SambungKataClient();

  useEffect(() => {
    client.startGame().then(res => setGame(res.data));
  }, []);

  const submit = async () => {
    const res = await client.submitAnswer(game.gameId, answer);
    setGame(res.data);
    setAnswer('');
  };

  if (!game) return <div>Loading...</div>;

  return (
    <div>
      <h2>Kata saat ini: {game.currentWord}</h2>
      <input
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Masukkan kata..."
      />
      <button onClick={submit}>Kirim</button>
      <p>Total langkah: {game.totalMoves}</p>
      <p>{game.message}</p>
    </div>
  );
}
\`\`\`

### Browser langsung (ES module)

\`\`\`html
<script type="module">
  import { SambungKataClient } from 'https://unpkg.com/${packageJson.name}@${packageJson.version}/dist/index.js';

  const client = new SambungKataClient();
  const game = await client.startGame();
  console.log(game.data.currentWord);
</script>
\`\`\`

### Serverless (Vercel, Netlify, dll.)

\`\`\`javascript
// Contoh fungsi serverless (Vercel)
import { SambungKataClient } from '${packageJson.name}';

export default async function handler(req, res) {
  const client = new SambungKataClient();
  const game = await client.startGame();
  res.status(200).json(game.data);
}
\`\`\`

## API Reference

### \`startGame()\`
Memulai sesi game baru.

- **Returns**: \`Promise<GameResponse>\`
- **Throws**: \`ApiError\` jika terjadi kegagalan jaringan atau API error.

### \`submitAnswer(gameId: string, answer: string)\`
Mengirim jawaban untuk game yang sedang berjalan.

- **Parameters**:
  - \`gameId\`: ID game yang didapat dari \`startGame()\`
  - \`answer\`: Kata jawaban
- **Returns**: \`Promise<GameResponse>\`
- **Throws**: \`ApiError\` jika jawaban tidak valid atau game tidak ditemukan.

### \`continueGame(gameId: string)\`
Mendapatkan state game terbaru (misalnya setelah refresh halaman).

- **Parameters**:
  - \`gameId\`: ID game
- **Returns**: \`Promise<GameResponse>\`
- **Throws**: \`ApiError\` jika game tidak ditemukan.

### \`endGame(gameId: string)\`
Mengakhiri sesi game.

- **Parameters**:
  - \`gameId\`: ID game
- **Returns**: \`Promise<GameResponse>\`
- **Throws**: \`ApiError\` jika game tidak ditemukan.

### Tipe \`GameResponse\`

\`\`\`typescript
interface GameResponse {
  success: boolean;
  data?: {
    gameId: string;
    currentWord: string;
    usedWords: string[];
    totalMoves: number;
    message: string;
  };
  error?: string;
  message?: string;
  gameId?: string;
}
\`\`\`

## Error Handling

Semua error dilempar sebagai \`ApiError\` yang mewarisi \`SambungKataError\`.

\`\`\`javascript
import { SambungKataClient, ApiError } from '${packageJson.name}';

try {
  await client.submitAnswer('invalid-id', 'kata');
} catch (error) {
  if (error instanceof ApiError) {
    console.log(error.statusCode, error.message);
  }
}
\`\`\`

## Lisensi

MIT © ${new Date().getFullYear()} devnovaa-id

---

Dibuat dengan ❤️ oleh [devnovaa-id](https://github.com/devnovaa-id)
`;

fs.writeFileSync(path.join(__dirname, 'README.md'), readmeContent, 'utf-8');
console.log('README.md berhasil dibuat!');
