import config from './config/config'
import app from './app'
import logger from './util/logger';
import databaseService from './service/databaseService';

const server = app.listen(config.PORT)

    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    ; (async () => {
        try {
            // Database connection
            const connection = await databaseService.connect()
            logger.info(`DATABASE_CONNECTION`, {
                meta: {
                    CONNECTION_NAME: connection.name
                }
            })
            logger.info(`Application started`, {
                meta: {
                    PORT: config.PORT,
                    SERVER_URL: config.SERVER_URL
                }
            })
        } catch (err) {
            logger.error(`Application error`,
                { meta: err }
            )
            server.close((error) => {
                if (error) {
                    logger.error(`Application error`, { meta: error })
                }
                process.exit(1)
            })
        }
    })()
