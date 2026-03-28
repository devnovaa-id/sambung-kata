export interface GameResponse {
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
