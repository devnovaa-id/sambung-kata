import type { GameResponse } from './types';
import { ApiError } from './errors';

export interface SambungKataClientOptions {
  baseURL?: string;
  fetchOptions?: RequestInit;
  timeout?: number;
}

export class SambungKataClient {
  private readonly baseURL: string;
  private readonly defaultFetchOptions: RequestInit;
  private readonly timeout: number;

  constructor(options: SambungKataClientOptions = {}) {
    this.baseURL = options.baseURL || 'https://api.devnova.icu/api/game/sambungKata';
    this.defaultFetchOptions = options.fetchOptions || {};
    this.timeout = options.timeout ?? 30000;
  }

  async startGame(options?: { lang?: 'id' | 'en' }): Promise<GameResponse> {
    const url = new URL(this.baseURL);
    if (options?.lang) {
      url.searchParams.set('lang', options.lang);
    }

    const response = await this.fetchWithTimeout(url.toString(), {
      method: 'GET',
      headers: {
        accept: 'application/json',
        ...this.defaultFetchOptions.headers,
      },
    });
    return this.handleResponse(response);
  }

  async submitAnswer(gameId: string, answer: string): Promise<GameResponse> {
    if (!gameId || !answer) {
      throw new ApiError(400, 'gameId dan answer wajib diisi');
    }

    const response = await this.fetchWithTimeout(this.baseURL, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
        ...this.defaultFetchOptions.headers,
      },
      body: JSON.stringify({ gameId, answer }),
    });
    return this.handleResponse(response);
  }

  async continueGame(gameId: string): Promise<GameResponse> {
    if (!gameId) {
      throw new ApiError(400, 'gameId wajib diisi');
    }

    const response = await this.fetchWithTimeout(this.baseURL, {
      method: 'PUT',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
        ...this.defaultFetchOptions.headers,
      },
      body: JSON.stringify({ gameId }),
    });
    return this.handleResponse(response);
  }

  async endGame(gameId: string): Promise<GameResponse> {
    if (!gameId) {
      throw new ApiError(400, 'gameId wajib diisi');
    }

    const response = await this.fetchWithTimeout(this.baseURL, {
      method: 'DELETE',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
        ...this.defaultFetchOptions.headers,
      },
      body: JSON.stringify({ gameId }),
    });
    return this.handleResponse(response);
  }

  private async fetchWithTimeout(url: string, options: RequestInit): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const mergedOptions: RequestInit = {
        ...this.defaultFetchOptions,
        ...options,
        signal: controller.signal,
      };
      return await fetch(url, mergedOptions);
    } finally {
      clearTimeout(timeoutId);
    }
  }

  private async handleResponse(response: Response): Promise<any> {
    let data: any;
    try {
      data = await response.json();
    } catch {
      throw new ApiError(response.status, 'Invalid JSON response from server');
    }

    if (!response.ok) {
      const errorMessage = data.error || data.message || `Request failed with status ${response.status}`;
      throw new ApiError(response.status, errorMessage);
    }
    return data;
  }
}