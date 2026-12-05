export type ErrorCode =
  | 'INVALID_INPUT'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'RATE_LIMITED'
  | 'DEMO_UNAVAILABLE'
  | 'UNAVAILABLE';

export interface ErrorResponse {
  error: {
    code: ErrorCode;
    message: string;
  };
}

export class DomainError extends Error {
  constructor(
    readonly code: ErrorCode,
    message: string,
  ) {
    super(message);
    this.name = 'DomainError';
  }
}
