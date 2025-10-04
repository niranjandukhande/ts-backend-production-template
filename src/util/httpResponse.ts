import { Request, Response } from 'express';
import { THttpResponse } from '../types/types';
import { eApplicationEnvironment } from '../constant/application';
import config from '../config/config'
import logger from './logger';

export default (req: Request, res: Response, responseStatusCode: number, responseMessage: string, data: unknown = null): void => {
    const response: THttpResponse = {
        success: true,
        statusCode: responseStatusCode,
        request: {
            ip: req.ip || null,
            method: req.method,
            url: req.originalUrl
        },
        message: responseMessage,
        data: data
    }

    // Log
    logger.info(`Controller response`, {
        meta: response
    })

    // Production Env check
    if (config.ENV === eApplicationEnvironment.PRODUCTION) {
        delete response.request.ip
    }

    res.status(responseStatusCode).json(response)
}
