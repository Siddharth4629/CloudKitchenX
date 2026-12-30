import { MessageKey, TranslationParams } from '../i18n/types';

export interface ErrorDetail {
  field?: string;
  code: string;
  message: string;
}

export interface AppErrorOptions {
  statusCode: number;
  code: string;
  messageKey: MessageKey;
  messageParams?: TranslationParams;
  details?: ErrorDetail[];
}

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly messageKey: MessageKey;
  public readonly messageParams?: TranslationParams;
  public readonly details?: ErrorDetail[];

  constructor(options: AppErrorOptions) {
    super(options.messageKey);
    this.name = 'AppError';
    this.statusCode = options.statusCode;
    this.code = options.code;
    this.messageKey = options.messageKey;
    this.messageParams = options.messageParams;
    this.details = options.details;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
