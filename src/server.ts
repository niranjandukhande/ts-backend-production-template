import config from './config/config'
import app from './app'

const server = app.listen(config.PORT)

    ; (() => {
        try {
            // Database connection
            //eslint-disable-next-line no-console
            console.info(`Application started`, {
                meta: {
                    PORT: config.PORT,
                    SERVER_URL: config.SERVER_URL
                }
            })
        } catch (err) {
            //eslint-disable-next-line no-console
            console.error(`Application error`,
                { meta: err }
            )
            server.close((error) => {
                if (error) {
                    //eslint-disable-next-line no-console
                    console.error(`Application error`, { meta: error })
                }
                process.exit(1)
            })
        }
    })()
