import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { BaseDomainException } from '../../domain/exceptions/base-domain.exception';
import { InsufficientFundsException } from '../../domain/exceptions/insufficient-funds.exception';
import { AccountNotFoundException } from '../../domain/exceptions/account-not-found.exception';
import { AccountLockedException } from '../../domain/exceptions/account-locked.exception';
import { InvalidLoanAmountException } from '../../domain/exceptions/invalid-loan-amount.exception';
import { BankStateException } from '../../domain/exceptions/bank-state.exception';
import { UserAlreadyExistsException } from '../../domain/exceptions/user-already-exists.exception';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status: HttpStatus;
    let message: string;
    let code: string;

    if (exception instanceof BaseDomainException) {
      ({ status, message, code } = this.handleDomainException(exception));
    } else if (exception instanceof HttpException) {
      status = exception.getStatus();
      message = exception.message;
      code = 'HTTP_EXCEPTION';
    } else {
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Internal server error';
      code = 'INTERNAL_ERROR';
    }

    response.status(status).json({
      statusCode: status,
      message,
      code,
      timestamp: new Date().toISOString(),
    });
  }

  private handleDomainException(exception: BaseDomainException): {
    status: HttpStatus;
    message: string;
    code: string;
  } {
    const code = exception.code;
    const message = exception.message;

    switch (exception.constructor) {
      case InsufficientFundsException:
        return { status: HttpStatus.BAD_REQUEST, message, code };
      case AccountNotFoundException:
        return { status: HttpStatus.NOT_FOUND, message, code };
      case AccountLockedException:
        return { status: HttpStatus.LOCKED, message, code };
      case InvalidLoanAmountException:
        return { status: HttpStatus.BAD_REQUEST, message, code };
      case BankStateException:
        return { status: HttpStatus.INTERNAL_SERVER_ERROR, message, code };
      case UserAlreadyExistsException:
        return { status: HttpStatus.BAD_REQUEST, message, code };
      default:
        return { status: HttpStatus.INTERNAL_SERVER_ERROR, message, code };
    }
  }
}
