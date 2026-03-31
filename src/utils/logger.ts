/**
 * Logging utility for development and debugging
 */

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

class Logger {
  private isDevelopment = import.meta.env.DEV;

  log(message: string, data?: any, level: LogLevel = 'info') {
    if (!this.isDevelopment && level === 'debug') return;

    const timestamp = new Date().toISOString();
    const prefix = `[${timestamp}] [${level.toUpperCase()}]`;

    switch (level) {
      case 'debug':
        console.debug(prefix, message, data);
        break;
      case 'info':
        console.info(prefix, message, data);
        break;
      case 'warn':
        console.warn(prefix, message, data);
        break;
      case 'error':
        console.error(prefix, message, data);
        break;
    }
  }

  debug(message: string, data?: any) {
    this.log(message, data, 'debug');
  }

  info(message: string, data?: any) {
    this.log(message, data, 'info');
  }

  warn(message: string, data?: any) {
    this.log(message, data, 'warn');
  }

  error(message: string, data?: any) {
    this.log(message, data, 'error');
  }
}

export const logger = new Logger();
