import type { GameResponse } from './types';
import { ApiError } from './errors';

export class SambungKataClient {
  private readonly baseURL = 'https://api.devnova.icu/api/game/sambungKata';

  async startGame(): Promise<GameResponse> {
    const response = await fetch(this.baseURL, {
      method: 'GET',
      headers: { accept: 'application/json' },
    });
    return this.handleResponse(response);
  }

  async submitAnswer(gameId: string, answer: string): Promise<GameResponse> {
    if (!gameId || !answer) {
      throw new ApiError(400, 'gameId dan answer wajib diisi');
    }

    const response = await fetch(this.baseURL, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ gameId, answer }),
    });
    return this.handleResponse(response);
  }

  async continueGame(gameId: string): Promise<GameResponse> {
    if (!gameId) {
      throw new ApiError(400, 'gameId wajib diisi');
    }

    const response = await fetch(this.baseURL, {
      method: 'PUT',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ gameId }),
    });
    return this.handleResponse(response);
  }

  async endGame(gameId: string): Promise<GameResponse> {
    if (!gameId) {
      throw new ApiError(400, 'gameId wajib diisi');
    }

    const response = await fetch(this.baseURL, {
      method: 'DELETE',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ gameId }),
    });
    return this.handleResponse(response);
  }

  private async handleResponse(response: Response): Promise<any> {
    const data = await response.json();
    if (!response.ok) {
      throw new ApiError(response.status, data.error || 'Request failed');
    }
    return data;
  }
}
