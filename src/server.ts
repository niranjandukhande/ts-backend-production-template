import config from './config/config'
import app from './app'
import logger from './util/logger';

const server = app.listen(config.PORT)

    ; (() => {
        try {
            // Database connection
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
