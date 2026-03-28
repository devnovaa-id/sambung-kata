export class SambungKataError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SambungKataError';
  }
}

export class ApiError extends SambungKataError {
  constructor(public statusCode: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}
